function fmt(n: number) {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n)
  }
  
  export default function HistoryTable({ turns }: { turns: any[] }) {
    const recent = [...turns].reverse().slice(0, 4)
    return (
      <div>
        <h2 className="text-gray-400 text-sm font-medium mb-3 uppercase tracking-wide">Recent History</h2>
        <table className="w-full text-sm">
          <thead>
            <tr className="text-gray-400 border-b border-gray-800">
              <th className="text-left pb-2">Quarter</th>
              <th className="text-right pb-2">Revenue</th>
              <th className="text-right pb-2">Net Income</th>
              <th className="text-right pb-2">Cash</th>
            </tr>
          </thead>
          <tbody>
            {recent.map((t, i) => (
              <tr key={i} className="border-b border-gray-800 text-white">
                <td className="py-2">Y{t.year} Q{t.quarter}</td>
                <td className="text-right py-2">{fmt(t.revenue)}</td>
                <td className={`text-right py-2 ${t.net_income >= 0 ? 'text-green-400' : 'text-red-400'}`}>{fmt(t.net_income)}</td>
                <td className="text-right py-2">{fmt(t.cash)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )
  }