'use client'

import { Download, Settings } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { formatDate, getGreeting } from '@/lib/utils'
import Link from 'next/link'

export function DashboardHeader() {
  const today = new Date()
  const greeting = getGreeting()

  const handleDownloadPDF = async () => {
    try {
      const response = await fetch('/api/generate-pdf', {
        method: 'POST',
      })

      if (!response.ok) throw new Error('Error generating PDF')

      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `strategic-pulse-${today.toISOString().split('T')[0]}.pdf`
      document.body.appendChild(a)
      a.click()
      window.URL.revokeObjectURL(url)
      document.body.removeChild(a)
    } catch (error) {
      console.error('Error downloading PDF:', error)
      alert('Error al generar el informe PDF')
    }
  }

  return (
    <header className="animate-fade-in">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-pulse-teal to-pulse-slate bg-clip-text text-transparent">
            Daily Strategic Pulse
          </h1>
          <div className="flex items-center gap-2 mt-2 text-muted-foreground">
            <span className="inline-block w-2 h-2 bg-green-500 rounded-full animate-pulse-dot"></span>
            <p className="text-sm">
              {greeting} • {formatDate(today, 'long')}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Link href="/settings">
            <Button variant="outline" size="sm">
              <Settings className="w-4 h-4 mr-2" />
              Configuración
            </Button>
          </Link>
          <Button
            onClick={handleDownloadPDF}
            className="bg-pulse-teal hover:bg-pulse-teal/90"
            size="sm"
          >
            <Download className="w-4 h-4 mr-2" />
            Descargar Informe
          </Button>
        </div>
      </div>

      <div className="h-1 w-full bg-gradient-to-r from-pulse-teal via-pulse-gold to-pulse-teal rounded-full opacity-20"></div>
    </header>
  )
}
