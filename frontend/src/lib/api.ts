import axios from 'axios'

const api = axios.create({
  baseURL: '',
})

export type ScenarioType = 'cpu_spike' | 'memory_leak' | 'system_error' | 'slow_query' | 'http_errors'

export interface ScenarioRun {
  id: string
  scenario: string
  status: string
  durationMs: number
  error?: string
  createdAt: string
}

export const runScenario = async (scenario: ScenarioType) => {
  const { data } = await api.post('/api/scenarios', { scenario })
  return data
}

export const getHistory = async (): Promise<ScenarioRun[]> => {
  const { data } = await api.get('/api/scenarios')
  return data
}
