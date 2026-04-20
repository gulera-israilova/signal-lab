'use client'

import { useQuery } from '@tanstack/react-query'
import { getHistory, ScenarioRun } from '@/lib/api'
import { Clock, RefreshCw } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'

export function RunHistory() {
  const { data, isLoading, refetch } = useQuery({
    queryKey: ['history'],
    queryFn: getHistory,
    refetchInterval: 5000,
  })

  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between space-y-0 pb-4 border-b border-gray-100">
        <div className="flex items-center gap-2">
          <Clock size={18} className="text-gray-400" />
          <CardTitle>Run History</CardTitle>
        </div>
        <Button variant="ghost" size="icon" onClick={() => refetch()}>
          <RefreshCw size={16} />
        </Button>
      </CardHeader>

      <CardContent className="p-0">
        {isLoading ? (
          <div className="p-6 text-center text-sm text-gray-400">Loading...</div>
        ) : !data?.length ? (
          <div className="p-6 text-center text-sm text-gray-400">No runs yet. Run a scenario above.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs text-gray-400 border-b border-gray-100">
                  <th className="px-6 py-3 font-medium">Scenario</th>
                  <th className="px-6 py-3 font-medium">Status</th>
                  <th className="px-6 py-3 font-medium">Duration</th>
                  <th className="px-6 py-3 font-medium">Time</th>
                  <th className="px-6 py-3 font-medium">Error</th>
                </tr>
              </thead>
              <tbody>
                {data.map((run: ScenarioRun) => (
                  <tr key={run.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-3 font-medium text-gray-700">{run.scenario}</td>
                    <td className="px-6 py-3">
                      <Badge variant={run.status === 'success' ? 'success' : 'destructive'}>
                        {run.status}
                      </Badge>
                    </td>
                    <td className="px-6 py-3 text-gray-500">{run.durationMs}ms</td>
                    <td className="px-6 py-3 text-gray-400">
                      {new Date(run.createdAt).toLocaleTimeString()}
                    </td>
                    <td className="px-6 py-3 text-red-500 text-xs max-w-xs truncate">
                      {run.error || '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
