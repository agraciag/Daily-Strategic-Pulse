// Type definitions for Daily Strategic Pulse

export type MarketCategory = 'index' | 'commodity' | 'forex' | 'crypto'

export interface MarketData {
  id: string
  symbol: string
  name: string
  price: number
  change: number
  volume?: number
  category: MarketCategory
  timestamp: Date
  metadata?: {
    high?: number
    low?: number
    open?: number
    previousClose?: number
  }
}

export type NewsCategory = 'economic' | 'political' | 'technology' | 'environmental' | 'other'
export type RelevanceLevel = 'high' | 'medium' | 'low'
export type Sentiment = 'positive' | 'neutral' | 'negative'

export interface NewsArticle {
  id: string
  title: string
  description?: string
  url?: string
  source: string
  category: NewsCategory
  country?: string
  relevance?: RelevanceLevel
  sentiment?: Sentiment
  aiTags?: string[]
  timestamp: Date
}

export type RiskLevel = 'low' | 'medium' | 'high'
export type VolatilityLevel = 'stable' | 'moderate' | 'high'

export interface StrategyBriefing {
  id: string
  date: Date
  briefingText: string
  riskLevel: RiskLevel
  opportunities: string[]
  alerts: string[]
  volatilityLevel: VolatilityLevel
  aiProvider: string
  aiModel: string
  generatedAt: Date
}

export type AIProvider = 'openai' | 'anthropic' | 'ollama'

export interface AIConfiguration {
  id: string
  provider: AIProvider
  enabled: boolean
  apiKey?: string
  model?: string
  endpoint?: string
  priority: number
  config?: Record<string, any>
}

export interface DashboardData {
  marketData: MarketData[]
  news: NewsArticle[]
  briefing: StrategyBriefing | null
  lastUpdated: Date
}

export interface ExecutiveTask {
  id: string
  title: string
  time?: string
  priority: 'high' | 'medium' | 'low'
  completed?: boolean
}

export interface EmailPreview {
  id: string
  from: string
  subject: string
  timestamp: Date
  unread: boolean
}

export interface AgendaItem {
  id: string
  time: string
  title: string
  attendees?: string[]
  location?: string
}

export interface PDFReportData {
  date: Date
  marketData: MarketData[]
  news: NewsArticle[]
  briefing: StrategyBriefing
  companyName: string
  logoUrl?: string
}

export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
  timestamp: Date
}
