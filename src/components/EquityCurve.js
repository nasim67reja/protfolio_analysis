"use client";

const POINTS = [
  10000, 10216, 10278, 10234, 10367, 10499, 10455, 10611, 10580, 10743,
  10700, 10835, 10912, 10876, 11010, 11145, 11090, 11234, 11302, 11450,
];

export default function EquityCurve() {
  const min = Math.min(...POINTS);
  const max = Math.max(...POINTS);
  const range = max - min;
  const w = 600;
  const h = 120;
  const pad = 8;

  const pts = POINTS.map((v, i) => {
    const x = pad + (i / (POINTS.length - 1)) * (w - pad * 2);
    const y = h - pad - ((v - min) / range) * (h - pad * 2);
    return `${x},${y}`;
  }).join(" ");

  const areaPath = `M${pad},${h - pad} ` +
    POINTS.map((v, i) => {
      const x = pad + (i / (POINTS.length - 1)) * (w - pad * 2);
      const y = h - pad - ((v - min) / range) * (h - pad * 2);
      return `L${x},${y}`;
    }).join(" ") +
    ` L${w - pad},${h - pad} Z`;

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-semibold text-white">Equity Curve</h2>
        <span className="text-xs text-green-400 font-semibold">+$1,450 (14.5%)</span>
      </div>
      <svg viewBox={`0 0 ${w} ${h}`} className="w-full" preserveAspectRatio="none">
        <defs>
          <linearGradient id="eq-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={areaPath} fill="url(#eq-fill)" />
        <polyline points={pts} fill="none" stroke="#3b82f6" strokeWidth="2" strokeLinejoin="round" />
      </svg>
      <p className="text-xs text-gray-600 mt-2 text-center">Sample equity curve — real data after MT5 sync</p>
    </div>
  );
}
