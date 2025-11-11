'use client'

import { useEffect, useState } from 'react'
import { formatDate } from '@/lib/utils'

export function DashboardFooter() {
  const [lastUpdate, setLastUpdate] = useState(new Date())

  useEffect(() => {
    // Update timestamp every minute
    const interval = setInterval(() => {
      setLastUpdate(new Date())
    }, 60000)

    return () => clearInterval(interval)
  }, [])

  return (
    <footer className="mt-12 pb-6 text-center text-sm text-muted-foreground border-t border-border pt-6">
      <div className="space-y-2">
        <p>
          Última actualización: {formatDate(lastUpdate, 'short')} • {formatDate(lastUpdate, 'time')}
        </p>
        <p className="text-xs">
          Daily Strategic Pulse • Powered by AI •
          <a
            href="https://github.com/yourusername/daily-strategic-pulse"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-1 text-pulse-teal hover:underline"
          >
            Ver código fuente
          </a>
        </p>
      </div>
    </footer>
  )
}
