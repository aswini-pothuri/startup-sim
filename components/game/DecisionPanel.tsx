'use client'

import { useState } from 'react'
import { PlayerDecisions } from '@/lib/types'

export default function DecisionPanel({
  onAdvance,
  loading,
}: {
  onAdvance: (decisions: PlayerDecisions) => void
  loading: boolean
}) {
  const [price, setPrice] = useState(100)
  const [newEngineers, setNewEngineers] = useState(0)
  const [newSales, setNewSales] = useState(0)
  const [salaryPct, setSalaryPct] = useState(100)

  function handleSubmit() {
    onAdvance({ price, newEngineers, newSales, salaryPct })
  }

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
      <h2 className="text-white font-bold text-lg mb-4">Decisions</h2>
      <div className="space-y-4">
        <div>
          <label className="text-gray-400 text-sm block mb-1">Unit Price ($)</label>
          <input type="number" value={price} onChange={e => setPrice(Number(e.target.value))}
            className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500" />
        </div>
        <div>
          <label className="text-gray-400 text-sm block mb-1">Hire Engineers</label>
          <input type="number" min={0} value={newEngineers} onChange={e => setNewEngineers(Number(e.target.value))}
            className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500" />
        </div>
        <div>
          <label className="text-gray-400 text-sm block mb-1">Hire Sales Staff</label>
          <input type="number" min={0} value={newSales} onChange={e => setNewSales(Number(e.target.value))}
            className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500" />
        </div>
        <div>
          <label className="text-gray-400 text-sm block mb-1">Salary (% of industry avg)</label>
          <input type="number" min={50} max={200} value={salaryPct} onChange={e => setSalaryPct(Number(e.target.value))}
            className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500" />
        </div>
        <button
          onClick={handleSubmit}
          disabled={loading}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-bold py-3 rounded-lg transition-colors mt-2"
        >
          {loading ? 'Advancing...' : 'Advance Quarter →'}
        </button>
      </div>
    </div>
  )
}