'use client'

import { useEffect, useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { formatCurrency, formatPercent, getChangeColor, getChangeIcon } from '@/lib/utils'
import { MarketData, MarketCategory } from '@/types'
import { TrendingUp, TrendingDown, Activity } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

// Mock data - Replace with API call
const mockMarketData: MarketData[] = [
  {
    id: '1',
    symbol: 'SPX',
    name: 'S&P 500',
    price: 4783.45,
    change: 0.87,
    volume: 3200000000,
    category: 'index',
    timestamp: new Date(),
    metadata: { high: 4795.2, low: 4765.8, previousClose: 4742.2 }
  },
  {
    id: '2',
    symbol: 'IXIC',
    name: 'NASDAQ',
    price: 14967.72,
    change: 1.24,
    category: 'index',
    timestamp: new Date(),
  },
  {
    id: '3',
    symbol: 'DJI',
    name: 'Dow Jones',
    price: 37440.34,
    change: 0.45,
    category: 'index',
    timestamp: new Date(),
  },
  {
    id: '4',
    symbol: 'GDAXI',
    name: 'DAX',
    price: 16745.23,
    change: -0.32,
    category: 'index',
    timestamp: new Date(),
  },
  {
    id: '5',
    symbol: 'N225',
    name: 'Nikkei 225',
    price: 33464.17,
    change: 1.15,
    category: 'index',
    timestamp: new Date(),
  },
  {
    id: '6',
    symbol: 'GC=F',
    name: 'Oro',
    price: 2067.80,
    change: 0.65,
    category: 'commodity',
    timestamp: new Date(),
  },
  {
    id: '7',
    symbol: 'SI=F',
    name: 'Plata',
    price: 23.14,
    change: 1.23,
    category: 'commodity',
    timestamp: new Date(),
  },
  {
    id: '8',
    symbol: 'CL=F',
    name: 'Petróleo WTI',
    price: 73.25,
    change: -0.89,
    category: 'commodity',
    timestamp: new Date(),
  },
  {
    id: '9',
    symbol: 'EURUSD',
    name: 'EUR/USD',
    price: 1.0935,
    change: 0.12,
    category: 'forex',
    timestamp: new Date(),
  },
  {
    id: '10',
    symbol: 'USDMXN',
    name: 'USD/MXN',
    price: 17.23,
    change: -0.34,
    category: 'forex',
    timestamp: new Date(),
  },
  {
    id: '11',
    symbol: 'BTC-USD',
    name: 'Bitcoin',
    price: 42567.89,
    change: 2.45,
    category: 'crypto',
    timestamp: new Date(),
  },
]

// Mock historical data for chart
const generateMockHistory = (basePrice: number, change: number) => {
  const data = []
  const points = 24
  for (let i = 0; i < points; i++) {
    const variation = (Math.random() - 0.5) * (basePrice * 0.02)
    const value = basePrice + variation + (change / 100 * basePrice * (i / points))
    data.push({
      time: `${i}:00`,
      value: parseFloat(value.toFixed(2))
    })
  }
  return data
}

function MarketCard({ market }: { market: MarketData }) {
  const chartData = generateMockHistory(market.price, market.change)

  return (
    <Card className="card-hover">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-lg">{market.name}</CardTitle>
            <CardDescription className="text-xs">{market.symbol}</CardDescription>
          </div>
          <div className={`flex items-center gap-1 ${getChangeColor(market.change)}`}>
            {market.change > 0 ? (
              <TrendingUp className="w-4 h-4" />
            ) : market.change < 0 ? (
              <TrendingDown className="w-4 h-4" />
            ) : (
              <Activity className="w-4 h-4" />
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <div className="flex items-baseline justify-between">
            <span className="text-2xl font-bold">
              {market.category === 'forex' || market.category === 'commodity'
                ? formatCurrency(market.price, 'USD')
                : market.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </span>
            <span className={`text-sm font-medium ${getChangeColor(market.change)}`}>
              {getChangeIcon(market.change)} {formatPercent(market.change)}
            </span>
          </div>

          {/* Mini chart */}
          <div className="h-16 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke={market.change >= 0 ? '#10b981' : '#ef4444'}
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {market.volume && (
            <div className="text-xs text-muted-foreground">
              Vol: {(market.volume / 1000000).toFixed(0)}M
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

export function MarketOverview() {
  const [marketData, setMarketData] = useState<MarketData[]>(mockMarketData)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    // TODO: Fetch real market data from API
    // fetchMarketData()
  }, [])

  const getDataByCategory = (category: MarketCategory) => {
    return marketData.filter(m => m.category === category)
  }

  return (
    <Card className="animate-fade-in">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Activity className="w-5 h-5 text-pulse-teal" />
          Market Overview
        </CardTitle>
        <CardDescription>Vista en tiempo real de los mercados globales</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="indices" className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-6">
            <TabsTrigger value="indices">Índices</TabsTrigger>
            <TabsTrigger value="commodities">Commodities</TabsTrigger>
            <TabsTrigger value="forex">Forex</TabsTrigger>
            <TabsTrigger value="crypto">Crypto</TabsTrigger>
          </TabsList>

          <TabsContent value="indices" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {getDataByCategory('index').map((market) => (
                <MarketCard key={market.id} market={market} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="commodities" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {getDataByCategory('commodity').map((market) => (
                <MarketCard key={market.id} market={market} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="forex" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {getDataByCategory('forex').map((market) => (
                <MarketCard key={market.id} market={market} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="crypto" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {getDataByCategory('crypto').map((market) => (
                <MarketCard key={market.id} market={market} />
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
