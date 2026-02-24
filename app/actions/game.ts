'use server'

import { createClient } from '@/lib/supabase/server'
import { advanceQuarter } from '@/lib/simulation'
import { PlayerDecisions } from '@/lib/types'

export async function getOrCreateGame() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('Not authenticated')

  // Check for existing active game
  const { data: existingGame } = await supabase
    .from('games')
    .select('*')
    .eq('user_id', user.id)
    .eq('status', 'active')
    .single()

  if (existingGame) {
    const { data: turns } = await supabase
      .from('turns')
      .select('*')
      .eq('game_id', existingGame.id)
      .order('created_at', { ascending: true })
    return { game: existingGame, turns: turns || [] }
  }

  // Create new game
  const { data: newGame } = await supabase
    .from('games')
    .insert({ user_id: user.id })
    .select()
    .single()

  // Insert initial turn (starting state)
  const initialTurn = {
    game_id: newGame.id,
    quarter: 1,
    year: 1,
    price: 100,
    new_engineers: 0,
    new_sales: 0,
    salary_pct: 100,
    engineers: 4,
    sales_staff: 2,
    product_quality: 50,
    demand: 0,
    units_sold: 0,
    revenue: 0,
    payroll: 0,
    net_income: 0,
    cash: 1_000_000,
  }

  await supabase.from('turns').insert(initialTurn)

  return { game: newGame, turns: [initialTurn] }
}

export async function advanceTurn(gameId: string, decisions: PlayerDecisions) {
  const supabase = await createClient()

  // Load last turn
  const { data: lastTurn } = await supabase
    .from('turns')
    .select('*')
    .eq('game_id', gameId)
    .order('created_at', { ascending: false })
    .limit(1)
    .single()

  const result = advanceQuarter(
    {
      cash: lastTurn.cash,
      engineers: lastTurn.engineers,
      salesStaff: lastTurn.sales_staff,
      productQuality: lastTurn.product_quality,
      quarter: lastTurn.quarter,
      year: lastTurn.year,
    },
    decisions
  )

  // Check end states
  let status = 'active'
  if (result.cash <= 0) status = 'lost'
  else if (result.year > 10) status = 'won'

  // Persist new turn
  await supabase.from('turns').insert({
    game_id: gameId,
    quarter: result.quarter,
    year: result.year,
    price: decisions.price,
    new_engineers: decisions.newEngineers,
    new_sales: decisions.newSales,
    salary_pct: decisions.salaryPct,
    engineers: result.engineers,
    sales_staff: result.salesStaff,
    product_quality: result.productQuality,
    demand: result.demand,
    units_sold: result.unitsSold,
    revenue: result.revenue,
    payroll: result.payroll,
    net_income: result.netIncome,
    cash: result.cash,
  })

  if (status !== 'active') {
    await supabase.from('games').update({ status }).eq('id', gameId)
  }

  return { result, status }
}

export async function resetGame() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('Not authenticated')

  await supabase
    .from('games')
    .update({ status: 'lost' })
    .eq('user_id', user.id)
    .eq('status', 'active')
}