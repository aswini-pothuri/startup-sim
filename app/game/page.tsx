'use client'

import { useEffect, useState } from 'react'
import { getOrCreateGame, advanceTurn, resetGame } from '@/app/actions/game'
import DecisionPanel from '@/components/game/DecisionPanel'
import MetricsBar from '@/components/dashboard/MetricsBar'
import HistoryTable from '@/components/dashboard/HistoryTable'
import OfficeViz from '@/components/office/OfficeViz'
import GameOverlay from '@/components/game/GameOverlay'
import { PlayerDecisions } from '@/lib/types'

export default function GamePage() {
  const [game, setGame] = useState<any>(null)
  const [turns, setTurns] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [advancing, setAdvancing] = useState(false)
  const [gameStatus, setGameStatus] = useState<'active' | 'won' | 'lost'>('active')

  useEffect(() => {
    getOrCreateGame().then(({ game, turns }) => {
      setGame(game)
      setTurns(turns)
      setGameStatus(game.status)
      setLoading(false)
    })
  }, [])

  async function handleAdvance(decisions: PlayerDecisions) {
    if (!game) return
    setAdvancing(true)
    const { result, status } = await advanceTurn(game.id, decisions)
    const { turns: freshTurns } = await getOrCreateGame()
    setTurns(freshTurns)
    setGameStatus(status as any)
    setAdvancing(false)
  }

  async function handleReset() {
    await resetGame()
    const { game, turns } = await getOrCreateGame()
    setGame(game)
    setTurns(turns)
    setGameStatus('active')
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center text-white">
        Loading your game...
      </div>
    )
  }

  const currentTurn = turns[turns.length - 1]

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {(gameStatus === 'won' || gameStatus === 'lost') && (
        <GameOverlay status={gameStatus} turns={turns} onReset={handleReset} />
      )}

      {/* Header */}
      <div className="border-b border-gray-800 px-6 py-4 flex items-center justify-between">
        <h1 className="text-xl font-bold">🚀 Startup Sim</h1>
        <div className="flex items-center gap-6 text-sm text-gray-400">
          <span>Year {currentTurn.year} · Q{currentTurn.quarter}</span>
          <span className={currentTurn.cash > 0 ? 'text-green-400 font-bold' : 'text-red-400 font-bold'}>
            Cash: {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(currentTurn.cash)}
          </span>
        </div>
      </div>

      {/* Main layout */}
      <div className="max-w-6xl mx-auto p-6 space-y-6">
        <MetricsBar turn={currentTurn} />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
            <OfficeViz engineers={currentTurn.engineers} salesStaff={currentTurn.sales_staff} />
          </div>
          <DecisionPanel onAdvance={handleAdvance} loading={advancing} />
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
          <HistoryTable turns={turns} />
        </div>
      </div>
    </div>
  )
}