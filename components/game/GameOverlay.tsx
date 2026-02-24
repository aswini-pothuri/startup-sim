export default function GameOverlay({
    status,
    turns,
    onReset,
  }: {
    status: 'won' | 'lost'
    turns: any[]
    onReset: () => void
  }) {
    const totalProfit = turns.reduce((sum, t) => sum + t.net_income, 0)
  
    return (
      <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-10 max-w-md w-full text-center">
          {status === 'won' ? (
            <>
              <div className="text-6xl mb-4">🏆</div>
              <h1 className="text-3xl font-bold text-white mb-2">You Won!</h1>
              <p className="text-gray-400 mb-2">You reached Year 10 with positive cash.</p>
              <p className="text-green-400 text-xl font-bold mb-6">
                Total Profit: {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(totalProfit)}
              </p>
            </>
          ) : (
            <>
              <div className="text-6xl mb-4">💸</div>
              <h1 className="text-3xl font-bold text-white mb-2">Bankrupt!</h1>
              <p className="text-gray-400 mb-6">You ran out of cash. Better luck next time.</p>
            </>
          )}
          <button
            onClick={onReset}
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg transition-colors"
          >
            Play Again
          </button>
        </div>
      </div>
    )
  }