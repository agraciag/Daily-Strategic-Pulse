import { AIProvider } from '@/types'
import OpenAI from 'openai'
import Anthropic from '@anthropic-ai/sdk'
import { Ollama } from 'ollama'

export interface AIMessage {
  role: 'system' | 'user' | 'assistant'
  content: string
}

export interface AIResponse {
  content: string
  provider: AIProvider
  model: string
  tokensUsed?: number
}

export interface AIProviderConfig {
  provider: AIProvider
  apiKey?: string
  model: string
  endpoint?: string
  enabled: boolean
}

class OpenAIProvider {
  private client: OpenAI | null = null

  configure(config: AIProviderConfig) {
    if (!config.apiKey) {
      throw new Error('OpenAI API key is required')
    }
    this.client = new OpenAI({
      apiKey: config.apiKey,
    })
  }

  async generate(messages: AIMessage[], model: string): Promise<AIResponse> {
    if (!this.client) {
      throw new Error('OpenAI provider not configured')
    }

    const response = await this.client.chat.completions.create({
      model,
      messages: messages.map(m => ({
        role: m.role,
        content: m.content,
      })),
      temperature: 0.7,
      max_tokens: 2000,
    })

    return {
      content: response.choices[0]?.message?.content || '',
      provider: 'openai',
      model,
      tokensUsed: response.usage?.total_tokens,
    }
  }
}

class AnthropicProvider {
  private client: Anthropic | null = null

  configure(config: AIProviderConfig) {
    if (!config.apiKey) {
      throw new Error('Anthropic API key is required')
    }
    this.client = new Anthropic({
      apiKey: config.apiKey,
    })
  }

  async generate(messages: AIMessage[], model: string): Promise<AIResponse> {
    if (!this.client) {
      throw new Error('Anthropic provider not configured')
    }

    // Convert messages format for Anthropic
    const systemMessage = messages.find(m => m.role === 'system')
    const conversationMessages = messages.filter(m => m.role !== 'system')

    const response = await this.client.messages.create({
      model,
      max_tokens: 2000,
      system: systemMessage?.content,
      messages: conversationMessages.map(m => ({
        role: m.role as 'user' | 'assistant',
        content: m.content,
      })),
    })

    const content = response.content[0]
    return {
      content: content.type === 'text' ? content.text : '',
      provider: 'anthropic',
      model,
      tokensUsed: response.usage.input_tokens + response.usage.output_tokens,
    }
  }
}

class OllamaProvider {
  private client: Ollama | null = null
  private endpoint: string = 'http://localhost:11434'

  configure(config: AIProviderConfig) {
    this.endpoint = config.endpoint || process.env.OLLAMA_URL || 'http://localhost:11434'
    this.client = new Ollama({
      host: this.endpoint,
    })
  }

  async generate(messages: AIMessage[], model: string): Promise<AIResponse> {
    if (!this.client) {
      throw new Error('Ollama provider not configured')
    }

    const response = await this.client.chat({
      model,
      messages: messages.map(m => ({
        role: m.role,
        content: m.content,
      })),
      options: {
        temperature: 0.7,
        num_predict: 2000,
      },
    })

    return {
      content: response.message.content,
      provider: 'ollama',
      model,
    }
  }
}

// Multi-provider AI Manager
export class AIManager {
  private providers: Map<AIProvider, any> = new Map()
  private activeProvider: AIProvider = 'ollama'
  private activeModel: string = 'llama3.2'

  constructor() {
    this.providers.set('openai', new OpenAIProvider())
    this.providers.set('anthropic', new AnthropicProvider())
    this.providers.set('ollama', new OllamaProvider())
  }

  configure(config: AIProviderConfig) {
    const provider = this.providers.get(config.provider)
    if (!provider) {
      throw new Error(`Unknown provider: ${config.provider}`)
    }

    try {
      provider.configure(config)
      if (config.enabled) {
        this.activeProvider = config.provider
        this.activeModel = config.model
      }
    } catch (error) {
      console.error(`Failed to configure ${config.provider}:`, error)
      throw error
    }
  }

  async generate(messages: AIMessage[]): Promise<AIResponse> {
    const provider = this.providers.get(this.activeProvider)
    if (!provider) {
      throw new Error(`Provider ${this.activeProvider} not initialized`)
    }

    try {
      return await provider.generate(messages, this.activeModel)
    } catch (error) {
      console.error(`AI generation error with ${this.activeProvider}:`, error)
      throw error
    }
  }

  getActiveProvider(): AIProvider {
    return this.activeProvider
  }

  getActiveModel(): string {
    return this.activeModel
  }

  setProvider(provider: AIProvider, model: string) {
    if (!this.providers.has(provider)) {
      throw new Error(`Unknown provider: ${provider}`)
    }
    this.activeProvider = provider
    this.activeModel = model
  }
}

// Singleton instance
let aiManager: AIManager | null = null

export function getAIManager(): AIManager {
  if (!aiManager) {
    aiManager = new AIManager()

    // Auto-configure based on environment variables
    const provider = (process.env.AI_PROVIDER as AIProvider) || 'ollama'

    if (provider === 'openai' && process.env.OPENAI_API_KEY) {
      aiManager.configure({
        provider: 'openai',
        apiKey: process.env.OPENAI_API_KEY,
        model: process.env.OPENAI_MODEL || 'gpt-4-turbo-preview',
        enabled: true,
      })
    } else if (provider === 'anthropic' && process.env.ANTHROPIC_API_KEY) {
      aiManager.configure({
        provider: 'anthropic',
        apiKey: process.env.ANTHROPIC_API_KEY,
        model: process.env.ANTHROPIC_MODEL || 'claude-3-5-sonnet-20241022',
        enabled: true,
      })
    } else {
      // Default to Ollama
      aiManager.configure({
        provider: 'ollama',
        model: process.env.OLLAMA_MODEL || 'llama3.2',
        endpoint: process.env.OLLAMA_URL || 'http://ollama:11434',
        enabled: true,
      })
    }
  }

  return aiManager
}
