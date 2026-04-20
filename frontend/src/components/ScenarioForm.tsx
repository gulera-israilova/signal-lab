'use client'

import { useForm } from 'react-hook-form'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { runScenario, ScenarioType } from '@/lib/api'
import { Play, Loader2, CheckCircle, XCircle } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'

const SCENARIOS: { value: ScenarioType; label: string; description: string; badge: 'warning' | 'destructive' | 'default' }[] = [
  { value: 'cpu_spike', label: 'CPU Spike', description: 'Heavy computation for 2s', badge: 'warning' },
  { value: 'memory_leak', label: 'Memory Leak', description: 'Allocates large arrays', badge: 'default' },
  { value: 'system_error', label: 'System Error', description: 'Throws error → Sentry', badge: 'destructive' },
  { value: 'slow_query', label: 'Slow Query', description: 'Simulates slow DB (~3s)', badge: 'warning' },
  { value: 'http_errors', label: 'HTTP Errors', description: 'Generates 4xx/5xx metrics', badge: 'default' },
]

interface FormValues {
  scenario: ScenarioType
}

export function ScenarioForm() {
  const { register, handleSubmit, watch } = useForm<FormValues>({
    defaultValues: { scenario: 'system_error' },
  })
  const queryClient = useQueryClient()
  const [lastResult, setLastResult] = useState<{ status: string; error?: string } | null>(null)

  const selected = watch('scenario')

  const mutation = useMutation({
    mutationFn: (data: FormValues) => runScenario(data.scenario),
    onSuccess: (data) => {
      setLastResult(data)
      queryClient.invalidateQueries({ queryKey: ['history'] })
    },
    onError: () => {
      setLastResult({ status: 'error', error: 'Request failed' })
    },
  })

  return (
    <Card>
      <CardHeader>
        <CardTitle>Run Scenario</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <form onSubmit={handleSubmit((data) => mutation.mutate(data))} className="space-y-4">
          <div className="grid grid-cols-1 gap-2">
            {SCENARIOS.map((s) => (
              <label
                key={s.value}
                className={`flex items-center gap-3 p-3 rounded-lg border-2 cursor-pointer transition-all ${
                  selected === s.value
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-100 hover:border-gray-200'
                }`}
              >
                <input
                  type="radio"
                  value={s.value}
                  {...register('scenario')}
                  className="accent-blue-600"
                />
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-sm">{s.label}</span>
                    <Badge variant={s.badge}>{s.value}</Badge>
                  </div>
                  <div className="text-xs text-gray-500 mt-0.5">{s.description}</div>
                </div>
              </label>
            ))}
          </div>

          <Button type="submit" disabled={mutation.isPending} className="w-full">
            {mutation.isPending ? (
              <><Loader2 size={16} className="animate-spin" /> Running...</>
            ) : (
              <><Play size={16} /> Run Scenario</>
            )}
          </Button>
        </form>

        {lastResult && (
          <div className={`flex items-center gap-2 p-3 rounded-lg text-sm font-medium ${
            lastResult.status === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'
          }`}>
            {lastResult.status === 'success'
              ? <><CheckCircle size={16} /> Completed successfully</>
              : <><XCircle size={16} /> {lastResult.error || 'Failed'}</>
            }
          </div>
        )}
      </CardContent>
    </Card>
  )
}
