'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import { NewsArticle, NewsCategory, RelevanceLevel } from '@/types'
import { Newspaper, ExternalLink, AlertCircle, TrendingUp, Lightbulb } from 'lucide-react'
import { truncateText } from '@/lib/utils'

// Mock news data
const mockNews: NewsArticle[] = [
  {
    id: '1',
    title: 'Fed mantiene tasas de interés sin cambios, señales de posible recorte en Q2',
    description: 'La Reserva Federal mantiene su política monetaria actual mientras evalúa indicadores de inflación. Los mercados reaccionan positivamente.',
    url: 'https://example.com',
    source: 'Reuters',
    category: 'economic',
    country: 'US',
    relevance: 'high',
    sentiment: 'neutral',
    aiTags: ['monetary-policy', 'inflation', 'interest-rates'],
    timestamp: new Date(),
  },
  {
    id: '2',
    title: 'Tensiones comerciales entre EE.UU. y China muestran señales de distensión',
    description: 'Nuevas conversaciones bilaterales sugieren un posible acuerdo comercial en el corto plazo.',
    url: 'https://example.com',
    source: 'Bloomberg',
    category: 'political',
    country: 'CN',
    relevance: 'high',
    sentiment: 'positive',
    aiTags: ['trade', 'diplomacy', 'china-us'],
    timestamp: new Date(),
  },
  {
    id: '3',
    title: 'Nuevas regulaciones de IA en la UE entran en vigor',
    description: 'El marco regulatorio europeo establece nuevos estándares para el desarrollo de inteligencia artificial.',
    url: 'https://example.com',
    source: 'Financial Times',
    category: 'technology',
    country: 'EU',
    relevance: 'medium',
    sentiment: 'neutral',
    aiTags: ['ai-regulation', 'technology', 'europe'],
    timestamp: new Date(),
  },
  {
    id: '4',
    title: 'Precio del petróleo cae ante expectativas de aumento en producción OPEP+',
    description: 'Los mercados energéticos ajustan precios anticipando un incremento en la producción.',
    url: 'https://example.com',
    source: 'WSJ',
    category: 'economic',
    country: 'SA',
    relevance: 'high',
    sentiment: 'negative',
    aiTags: ['oil', 'opec', 'energy'],
    timestamp: new Date(),
  },
  {
    id: '5',
    title: 'Bitcoin supera los $43,000 impulsado por nuevos ETFs institucionales',
    description: 'La aprobación de fondos cotizados impulsa la adopción institucional de criptomonedas.',
    url: 'https://example.com',
    source: 'CoinDesk',
    category: 'economic',
    country: 'US',
    relevance: 'medium',
    sentiment: 'positive',
    aiTags: ['crypto', 'bitcoin', 'etf'],
    timestamp: new Date(),
  },
  {
    id: '6',
    title: 'Nuevas políticas ambientales en Asia impulsan mercado de energías renovables',
    description: 'China e India anuncian objetivos ambiciosos de carbono neutral para 2050.',
    url: 'https://example.com',
    source: 'The Guardian',
    category: 'environmental',
    country: 'CN',
    relevance: 'medium',
    sentiment: 'positive',
    aiTags: ['climate', 'renewables', 'asia'],
    timestamp: new Date(),
  },
]

const categoryColors: Record<NewsCategory, string> = {
  economic: 'bg-blue-500',
  political: 'bg-purple-500',
  technology: 'bg-green-500',
  environmental: 'bg-emerald-500',
  other: 'bg-gray-500',
}

const categoryLabels: Record<NewsCategory, string> = {
  economic: 'Económica',
  political: 'Política',
  technology: 'Tecnología',
  environmental: 'Ambiental',
  other: 'Otros',
}

const relevanceIcons: Record<RelevanceLevel, React.ReactNode> = {
  high: <AlertCircle className="w-3 h-3" />,
  medium: <TrendingUp className="w-3 h-3" />,
  low: <Lightbulb className="w-3 h-3" />,
}

const relevanceLabels: Record<RelevanceLevel, string> = {
  high: 'Alta Relevancia',
  medium: 'Relevancia Media',
  low: 'Para Seguimiento',
}

function NewsCard({ article }: { article: NewsArticle }) {
  return (
    <Card className="card-hover">
      <CardContent className="pt-6">
        <div className="space-y-3">
          {/* Header with badges */}
          <div className="flex items-start justify-between gap-2">
            <div className="flex flex-wrap gap-2">
              <Badge className={`${categoryColors[article.category]} text-white`}>
                {categoryLabels[article.category]}
              </Badge>
              {article.relevance && (
                <Badge variant="outline" className="flex items-center gap-1">
                  {relevanceIcons[article.relevance]}
                  {relevanceLabels[article.relevance]}
                </Badge>
              )}
            </div>
          </div>

          {/* Title */}
          <h3 className="font-semibold text-lg leading-tight hover:text-pulse-teal transition-colors">
            <a
              href={article.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-2"
            >
              {article.title}
              <ExternalLink className="w-4 h-4 mt-1 flex-shrink-0 opacity-50" />
            </a>
          </h3>

          {/* Description */}
          {article.description && (
            <p className="text-sm text-muted-foreground">
              {truncateText(article.description, 150)}
            </p>
          )}

          {/* Footer */}
          <div className="flex items-center justify-between text-xs text-muted-foreground pt-2 border-t">
            <span className="font-medium">{article.source}</span>
            <div className="flex items-center gap-2">
              {article.country && (
                <span className="text-xs px-2 py-0.5 bg-secondary rounded">
                  {article.country}
                </span>
              )}
              {article.aiTags && article.aiTags.length > 0 && (
                <div className="flex gap-1">
                  {article.aiTags.slice(0, 2).map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2 py-0.5 bg-pulse-teal/10 text-pulse-teal rounded"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export function GlobalHeadlines() {
  const [news] = useState<NewsArticle[]>(mockNews)

  return (
    <Card className="animate-fade-in">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Newspaper className="w-5 h-5 text-pulse-teal" />
          Global Headlines
        </CardTitle>
        <CardDescription>
          Noticias relevantes clasificadas y analizadas por IA
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[600px] pr-4">
          <div className="space-y-4">
            {news.map((article) => (
              <NewsCard key={article.id} article={article} />
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  )
}
