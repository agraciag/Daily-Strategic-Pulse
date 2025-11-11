import { NextResponse } from 'next/server'
import { generateStrategicBriefing } from '@/lib/services/briefing-service'

// Mock data for now - replace with actual DB queries
const mockMarketData = [
  { id: '1', symbol: 'SPX', name: 'S&P 500', price: 4783.45, change: 0.87, category: 'index' as const, timestamp: new Date() },
  { id: '2', symbol: 'IXIC', name: 'NASDAQ', price: 14967.72, change: 1.24, category: 'index' as const, timestamp: new Date() },
]

const mockNews = [
  {
    id: '1',
    title: 'Fed mantiene tasas de interés',
    description: 'La Fed mantiene política monetaria',
    source: 'Reuters',
    category: 'economic' as const,
    relevance: 'high' as const,
    sentiment: 'neutral' as const,
    timestamp: new Date(),
  },
]

export async function POST() {
  try {
    const briefing = await generateStrategicBriefing(mockMarketData, mockNews)

    return NextResponse.json({
      success: true,
      data: {
        ...briefing,
        id: crypto.randomUUID(),
        date: new Date(),
        generatedAt: new Date(),
      },
    })
  } catch (error) {
    console.error('Error in briefing generation API:', error)
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to generate briefing',
      },
      { status: 500 }
    )
  }
}

export async function GET() {
  return NextResponse.json({
    success: true,
    message: 'Use POST to generate a new briefing',
  })
}
