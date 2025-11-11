import { getAIManager, AIMessage } from '@/lib/ai/providers'
import { MarketData, NewsArticle, StrategyBriefing } from '@/types'

const BRIEFING_SYSTEM_PROMPT = `Eres un analista estratégico senior especializado en mercados globales, geopolítica y estrategia empresarial.

Tu tarea es generar un briefing ejecutivo conciso que sintetice:
1. Estado actual de mercados financieros globales
2. Eventos geopolíticos relevantes con impacto empresarial
3. Oportunidades estratégicas identificadas
4. Alertas y riesgos a monitorear
5. Recomendaciones de alto nivel

Características del briefing:
- Máximo 4 párrafos de 3-4 líneas cada uno
- Tono profesional, directo y orientado a acción
- Enfoque en implicaciones estratégicas, no solo datos
- Identifica correlaciones entre eventos
- Prioriza información de alta relevancia ejecutiva

Formato de respuesta:
{
  "briefingText": "texto del briefing en párrafos",
  "riskLevel": "low|medium|high",
  "volatilityLevel": "stable|moderate|high",
  "opportunities": ["oportunidad 1", "oportunidad 2", ...],
  "alerts": ["alerta 1", "alerta 2", ...]
}

Devuelve SOLO el JSON, sin texto adicional.`

export async function generateStrategicBriefing(
  marketData: MarketData[],
  newsArticles: NewsArticle[]
): Promise<Omit<StrategyBriefing, 'id' | 'date' | 'generatedAt'>> {
  const aiManager = getAIManager()

  // Prepare context for AI
  const marketSummary = marketData
    .slice(0, 10) // Top 10 most relevant
    .map(m => `${m.name} (${m.symbol}): ${m.price} (${m.change > 0 ? '+' : ''}${m.change.toFixed(2)}%)`)
    .join('\n')

  const newsSummary = newsArticles
    .filter(n => n.relevance === 'high')
    .slice(0, 8)
    .map(n => `[${n.category.toUpperCase()}] ${n.title} (${n.source})`)
    .join('\n')

  const userPrompt = `Analiza la siguiente información de mercados y noticias globales para generar un briefing estratégico ejecutivo.

DATOS DE MERCADO:
${marketSummary}

NOTICIAS RELEVANTES:
${newsSummary}

Genera el briefing en formato JSON como se especificó en las instrucciones del sistema.`

  const messages: AIMessage[] = [
    { role: 'system', content: BRIEFING_SYSTEM_PROMPT },
    { role: 'user', content: userPrompt },
  ]

  try {
    const response = await aiManager.generate(messages)

    // Parse AI response
    let parsedResponse
    try {
      // Try to extract JSON from response
      const jsonMatch = response.content.match(/\{[\s\S]*\}/)
      if (jsonMatch) {
        parsedResponse = JSON.parse(jsonMatch[0])
      } else {
        parsedResponse = JSON.parse(response.content)
      }
    } catch (parseError) {
      console.error('Failed to parse AI response as JSON:', response.content)
      // Fallback to a structured response
      parsedResponse = {
        briefingText: response.content,
        riskLevel: 'medium',
        volatilityLevel: 'moderate',
        opportunities: [],
        alerts: [],
      }
    }

    return {
      briefingText: parsedResponse.briefingText || response.content,
      riskLevel: parsedResponse.riskLevel || 'medium',
      volatilityLevel: parsedResponse.volatilityLevel || 'moderate',
      opportunities: parsedResponse.opportunities || [],
      alerts: parsedResponse.alerts || [],
      aiProvider: response.provider,
      aiModel: response.model,
    }
  } catch (error) {
    console.error('Error generating briefing:', error)
    throw new Error('Failed to generate strategic briefing')
  }
}

export async function classifyNews(article: {
  title: string
  description?: string
}): Promise<{
  category: string
  relevance: string
  sentiment: string
  tags: string[]
}> {
  const aiManager = getAIManager()

  const systemPrompt = `Eres un clasificador de noticias. Analiza el titular y descripción, y devuelve un JSON con:
{
  "category": "economic|political|technology|environmental|other",
  "relevance": "high|medium|low",
  "sentiment": "positive|neutral|negative",
  "tags": ["tag1", "tag2", "tag3"]
}
Devuelve SOLO el JSON.`

  const userPrompt = `Clasifica esta noticia:
Título: ${article.title}
${article.description ? `Descripción: ${article.description}` : ''}`

  const messages: AIMessage[] = [
    { role: 'system', content: systemPrompt },
    { role: 'user', content: userPrompt },
  ]

  try {
    const response = await aiManager.generate(messages)
    const jsonMatch = response.content.match(/\{[\s\S]*\}/)
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0])
    }
    return JSON.parse(response.content)
  } catch (error) {
    console.error('Error classifying news:', error)
    return {
      category: 'other',
      relevance: 'medium',
      sentiment: 'neutral',
      tags: [],
    }
  }
}
