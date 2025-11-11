'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import { StrategyBriefing } from '@/types'
import { Brain, AlertTriangle, TrendingUp, Shield, Activity } from 'lucide-react'
import { getRiskColor, getRiskIcon } from '@/lib/utils'

// Mock briefing data
const mockBriefing: StrategyBriefing = {
  id: '1',
  date: new Date(),
  briefingText: `Los mercados globales muestran una tendencia positiva generalizada, impulsados por señales de estabilización en la política monetaria de la Fed. El índice S&P 500 continúa cerca de máximos históricos (+0.87%), mientras que el NASDAQ lidera las ganancias (+1.24%) gracias al sector tecnológico.

En el contexto geopolítico, las tensiones comerciales entre EE.UU. y China muestran signos de distensión, lo que podría favorecer la confianza de inversionistas institucionales en el corto plazo. Sin embargo, persiste incertidumbre en torno a las políticas de producción de OPEP+, afectando negativamente al petróleo WTI (-0.89%).

El sector cripto muestra fortaleza con Bitcoin superando los $42,000, impulsado por la aprobación de nuevos ETFs institucionales. Esto podría abrir oportunidades de diversificación para portafolios corporativos.

Recomendación estratégica: Mantener enfoque en sectores tecnológicos y energías renovables. Monitorear de cerca desarrollos en regulación de IA en Europa y su potencial impacto en operaciones internacionales.`,
  riskLevel: 'medium',
  opportunities: [
    'Adopción institucional de criptoactivos mediante ETFs regulados',
    'Expansión en mercados asiáticos de energías renovables',
    'Posicionamiento en tecnologías reguladas de IA bajo marco europeo',
    'Diversificación geográfica ante mejora en relaciones comerciales',
  ],
  alerts: [
    'Volatilidad esperada en mercados energéticos por decisiones OPEP+',
    'Posibles cambios en política monetaria Fed en Q2 2024',
    'Monitorear implementación de nuevas regulaciones de IA en Europa',
  ],
  volatilityLevel: 'moderate',
  aiProvider: 'ollama',
  aiModel: 'llama3.2',
  generatedAt: new Date(),
}

export function StrategicBriefing() {
  const [briefing] = useState<StrategyBriefing>(mockBriefing)
  const [isGenerating, setIsGenerating] = useState(false)

  const handleRegenerateBriefing = async () => {
    setIsGenerating(true)
    try {
      const response = await fetch('/api/briefing/generate', {
        method: 'POST',
      })
      const data = await response.json()
      // Update briefing state with new data
      console.log('New briefing:', data)
    } catch (error) {
      console.error('Error regenerating briefing:', error)
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <Card className="animate-fade-in">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Brain className="w-5 h-5 text-pulse-teal" />
          Strategic Pulse Briefing
        </CardTitle>
        <CardDescription>Análisis estratégico generado por IA</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Status Indicators */}
        <div className="flex items-center justify-between p-3 bg-secondary/50 rounded-lg">
          <div className="flex items-center gap-2">
            <span className={getRiskColor(briefing.riskLevel)}>
              {getRiskIcon(briefing.riskLevel)}
            </span>
            <div>
              <p className="text-sm font-medium">Nivel de Riesgo</p>
              <p className={`text-xs ${getRiskColor(briefing.riskLevel)}`}>
                {briefing.riskLevel.toUpperCase()}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-muted-foreground" />
            <div>
              <p className="text-sm font-medium">Volatilidad</p>
              <p className="text-xs text-muted-foreground">
                {briefing.volatilityLevel.toUpperCase()}
              </p>
            </div>
          </div>
        </div>

        {/* AI Provider Badge */}
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <Badge variant="outline" className="text-xs">
            <Brain className="w-3 h-3 mr-1" />
            {briefing.aiProvider.toUpperCase()} • {briefing.aiModel}
          </Badge>
          <button
            onClick={handleRegenerateBriefing}
            disabled={isGenerating}
            className="text-pulse-teal hover:underline disabled:opacity-50"
          >
            {isGenerating ? 'Generando...' : 'Regenerar'}
          </button>
        </div>

        {/* Main Briefing Text */}
        <ScrollArea className="h-64">
          <div className="prose prose-sm dark:prose-invert pr-4">
            <p className="text-sm leading-relaxed whitespace-pre-line">
              {briefing.briefingText}
            </p>
          </div>
        </ScrollArea>

        {/* Opportunities */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-green-600 dark:text-green-400" />
            <h4 className="text-sm font-semibold">Oportunidades</h4>
          </div>
          <ul className="space-y-2">
            {briefing.opportunities.map((opportunity, idx) => (
              <li key={idx} className="flex items-start gap-2 text-sm">
                <span className="text-green-600 dark:text-green-400 mt-0.5">•</span>
                <span>{opportunity}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Alerts */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-yellow-600 dark:text-yellow-400" />
            <h4 className="text-sm font-semibold">Alertas</h4>
          </div>
          <ul className="space-y-2">
            {briefing.alerts.map((alert, idx) => (
              <li key={idx} className="flex items-start gap-2 text-sm">
                <span className="text-yellow-600 dark:text-yellow-400 mt-0.5">⚠</span>
                <span>{alert}</span>
              </li>
            ))}
          </ul>
        </div>
      </CardContent>
    </Card>
  )
}
