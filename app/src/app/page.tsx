import { DashboardHeader } from '@/components/dashboard/header'
import { MarketOverview } from '@/components/dashboard/market-overview'
import { GlobalHeadlines } from '@/components/dashboard/global-headlines'
import { StrategicBriefing } from '@/components/dashboard/strategic-briefing'
import { ExecutiveWorkspace } from '@/components/dashboard/executive-workspace'
import { DashboardFooter } from '@/components/dashboard/footer'

export default function HomePage() {
  return (
    <main className="container mx-auto px-4 py-6 max-w-[1600px]">
      {/* Header con título, saludo y botón de descarga */}
      <DashboardHeader />

      {/* Grid principal del dashboard */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
        {/* Columna izquierda - Market Overview (2/3 del ancho) */}
        <div className="lg:col-span-2 space-y-6">
          <MarketOverview />
          <GlobalHeadlines />
        </div>

        {/* Columna derecha - Briefing y Workspace (1/3 del ancho) */}
        <div className="lg:col-span-1 space-y-6">
          <StrategicBriefing />
          <ExecutiveWorkspace />
        </div>
      </div>

      {/* Footer */}
      <DashboardFooter />
    </main>
  )
}
