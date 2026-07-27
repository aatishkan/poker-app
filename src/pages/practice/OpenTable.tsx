// Open Table Mode — full implementation in Step 14
// This is the shell that wires up routing.

export default function OpenTable() {
  return (
    <div className="max-w-2xl mx-auto p-6 pb-24">
      <h1 className="text-2xl font-bold text-white mb-2">Open Table</h1>
      <p className="text-gray-400 mb-8">Play full 6-max hands against AI opponents.</p>

      <div className="bg-gray-900 border border-gray-700 rounded-xl p-8 text-center">
        <div className="text-4xl mb-4">🃏</div>
        <p className="text-gray-400 mb-6">Open Table Mode is coming soon.</p>
        <div className="bg-gray-800 rounded-lg p-4 text-left text-sm text-gray-500">
          <p className="font-semibold text-gray-400 mb-2">What's coming:</p>
          <ul className="space-y-1">
            <li>• Full 6-max hand simulation</li>
            <li>• AI opponents with tendencies (tight/loose/aggressive/passive)</li>
            <li>• Decisions at every street</li>
            <li>• Post-hand breakdown with correct/acceptable/wrong at each decision</li>
            <li>• Position-sensitive preflop range chart for mistakes</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
