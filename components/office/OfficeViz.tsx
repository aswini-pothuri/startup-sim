const MAX_DESKS = 30

type DeskType = 'engineer' | 'sales' | 'empty'

function Desk({ type }: { type: DeskType }) {
  const colors = {
    engineer: 'bg-blue-500 border-blue-400',
    sales: 'bg-green-500 border-green-400',
    empty: 'bg-gray-800 border-gray-700',
  }
  const icons = {
    engineer: '💻',
    sales: '📞',
    empty: '·',
  }
  return (
    <div className={`${colors[type]} border rounded-lg p-2 flex items-center justify-center text-lg aspect-square`}>
      {icons[type]}
    </div>
  )
}

export default function OfficeViz({ engineers, salesStaff }: { engineers: number; salesStaff: number }) {
  return (
    <div>
      <h2 className="text-gray-400 text-sm font-medium mb-3 uppercase tracking-wide">Office</h2>
      <div className="grid grid-cols-6 gap-2">
        {Array.from({ length: MAX_DESKS }).map((_, i) => {
          const type: DeskType =
            i < engineers ? 'engineer'
            : i < engineers + salesStaff ? 'sales'
            : 'empty'
          return <Desk key={i} type={type} />
        })}
      </div>
      <div className="flex gap-4 mt-3 text-sm">
        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-blue-500 inline-block" /> Engineers ({engineers})</span>
        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-green-500 inline-block" /> Sales ({salesStaff})</span>
      </div>
    </div>
  )
}