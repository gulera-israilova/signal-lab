'use client'

import { ScenarioForm } from '@/components/ScenarioForm'
import { RunHistory } from '@/components/RunHistory'
import { ObsLinks } from '@/components/ObsLinks'
import { Activity } from 'lucide-react'

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="max-w-5xl mx-auto flex items-center gap-3">
          <Activity className="text-blue-600" size={28} />
          <div>
            <h1 className="text-xl font-bold text-gray-900">Signal Lab</h1>
            <p className="text-sm text-gray-500">Observability playground</p>
          </div>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-6 py-8 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2">
            <ScenarioForm />
          </div>
          <div>
            <ObsLinks />
          </div>
        </div>
        <RunHistory />
      </div>
    </main>
  )
}
