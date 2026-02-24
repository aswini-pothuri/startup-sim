export interface TurnState {
    cash: number
    engineers: number
    salesStaff: number
    productQuality: number
    quarter: number
    year: number
  }
  
  export interface PlayerDecisions {
    price: number
    newEngineers: number
    newSales: number
    salaryPct: number
  }
  
  export interface TurnResult extends TurnState {
    demand: number
    unitsSold: number
    revenue: number
    payroll: number
    netIncome: number
    hireCost: number
  }
  
  const INDUSTRY_AVG_SALARY = 30_000
  const HIRE_COST_PER_PERSON = 5_000
  
  export function advanceQuarter(
    state: TurnState,
    decisions: PlayerDecisions
  ): TurnResult {
    const { price, newEngineers, newSales, salaryPct } = decisions
  
    // Updated headcount
    const engineers = state.engineers + newEngineers
    const salesStaff = state.salesStaff + newSales
  
    // One-time hiring cost
    const hireCost = (newEngineers + newSales) * HIRE_COST_PER_PERSON
  
    // Product quality improves each quarter
    const productQuality = Math.min(100, state.productQuality + engineers * 0.5)
  
    // Demand and sales
    const demand = Math.max(0, productQuality * 10 - price * 0.0001)
    const unitsSold = Math.floor(demand * salesStaff * 0.5)
  
    // Financials
    const revenue = price * unitsSold
    const salaryPerPerson = (salaryPct / 100) * INDUSTRY_AVG_SALARY
    const payroll = salaryPerPerson * (engineers + salesStaff)
    const netIncome = revenue - payroll
  
    // End of quarter cash
    const cash = state.cash + netIncome - hireCost
  
    // Advance time
    const totalQuarters = (state.year - 1) * 4 + state.quarter + 1
    const year = Math.ceil(totalQuarters / 4)
    const quarter = ((totalQuarters - 1) % 4) + 1
  
    return {
      cash,
      engineers,
      salesStaff,
      productQuality,
      demand,
      unitsSold,
      revenue,
      payroll,
      netIncome,
      hireCost,
      quarter,
      year,
    }
  }