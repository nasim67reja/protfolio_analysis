const SAMPLE_TRADES = [
  { id: 1, symbol: "XAUUSD", type: "BUY",  entry: 2312.50, exit: 2334.10, lots: 0.10, pnl: 216.00,  date: "2025-05-10" },
  { id: 2, symbol: "EURUSD", type: "SELL", entry: 1.0872,  exit: 1.0841,  lots: 0.20, pnl: 62.00,   date: "2025-05-09" },
  { id: 3, symbol: "GBPUSD", type: "BUY",  entry: 1.2645,  exit: 1.2601,  lots: 0.10, pnl: -44.00,  date: "2025-05-08" },
  { id: 4, symbol: "XAUUSD", type: "SELL", entry: 2298.00, exit: 2271.30,  lots: 0.05, pnl: 133.50,  date: "2025-05-07" },
  { id: 5, symbol: "USDJPY", type: "BUY",  entry: 154.320, exit: 153.870, lots: 0.10, pnl: -32.20,  date: "2025-05-06" },
];

export default function TradeTable() {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
      <div className="px-5 py-4 border-b border-gray-800 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-white">Recent Trades</h2>
        <span className="text-xs text-gray-500">Sample data — connect MT5 to load real trades</span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-xs text-gray-500 uppercase tracking-wider border-b border-gray-800">
              <th className="text-left px-5 py-3">Symbol</th>
              <th className="text-left px-5 py-3">Type</th>
              <th className="text-right px-5 py-3">Entry</th>
              <th className="text-right px-5 py-3">Exit</th>
              <th className="text-right px-5 py-3">Lots</th>
              <th className="text-right px-5 py-3">P&L</th>
              <th className="text-left px-5 py-3">Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-800">
            {SAMPLE_TRADES.map((t) => (
              <tr key={t.id} className="hover:bg-gray-800/50 transition-colors cursor-pointer">
                <td className="px-5 py-3 font-medium text-white">{t.symbol}</td>
                <td className="px-5 py-3">
                  <span
                    className={`px-2 py-0.5 rounded text-xs font-semibold ${
                      t.type === "BUY"
                        ? "bg-green-900/60 text-green-400"
                        : "bg-red-900/60 text-red-400"
                    }`}
                  >
                    {t.type}
                  </span>
                </td>
                <td className="px-5 py-3 text-right text-gray-300 font-mono">{t.entry}</td>
                <td className="px-5 py-3 text-right text-gray-300 font-mono">{t.exit}</td>
                <td className="px-5 py-3 text-right text-gray-400">{t.lots}</td>
                <td
                  className={`px-5 py-3 text-right font-semibold font-mono ${
                    t.pnl >= 0 ? "text-green-400" : "text-red-400"
                  }`}
                >
                  {t.pnl >= 0 ? "+" : ""}
                  {t.pnl.toFixed(2)}
                </td>
                <td className="px-5 py-3 text-gray-500">{t.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
