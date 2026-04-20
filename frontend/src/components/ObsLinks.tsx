'use client'

import { ExternalLink } from 'lucide-react'

const LINKS = [
  { label: 'Grafana', url: 'http://localhost:3002', description: 'Dashboards: metrics + logs', color: 'text-orange-600' },
  { label: 'Prometheus', url: 'http://localhost:9090', description: 'Raw metrics & queries', color: 'text-red-600' },
  { label: 'Loki', url: 'http://localhost:3100', description: 'Log aggregation', color: 'text-yellow-600' },
  { label: 'API Docs', url: 'http://localhost:3001/api', description: 'Swagger UI', color: 'text-blue-600' },
]

export function ObsLinks() {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">Observability</h2>
      <div className="space-y-2">
        {LINKS.map((link) => (
          <a
            key={link.label}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between p-3 rounded-lg border border-gray-100 hover:border-gray-200 hover:bg-gray-50 transition-all group"
          >
            <div>
              <div className={`font-medium text-sm ${link.color}`}>{link.label}</div>
              <div className="text-xs text-gray-400">{link.description}</div>
            </div>
            <ExternalLink size={14} className="text-gray-300 group-hover:text-gray-500 transition-colors" />
          </a>
        ))}
      </div>
    </div>
  )
}
