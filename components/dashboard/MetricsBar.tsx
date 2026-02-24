function Metric({ label, value }: { label: string; value: string }) {
    return (
      <div className="bg-gray-900 border border-gray-800 rounded-lg p-4">
        <p className="text-gray-400 text-xs uppercase tracking-wide mb-1">{label}</p>
        <p className="text-white text-xl font-bold">{value}</p>
      </div>
    )
  }
  
  function fmt(n: number) {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n)
  }
  
  export default function MetricsBar({ turn }: { turn: any }) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <Metric label="Cash" value={fmt(turn.cash)} />
        <Metric label="Revenue" value={fmt(turn.revenue)} />
        <Metric label="Net Income" value={fmt(turn.net_income)} />
        <Metric label="Headcount" value={`${turn.engineers + turn.sales_staff} people`} />
      </div>
    )
  }
  