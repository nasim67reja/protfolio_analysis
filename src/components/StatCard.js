export default function StatCard({ title, value, sub, trend, color = "blue" }) {
  const colors = {
    blue: "border-blue-500 text-blue-400",
    green: "border-green-500 text-green-400",
    red: "border-red-500 text-red-400",
    yellow: "border-yellow-500 text-yellow-400",
  };

  return (
    <div className={`bg-gray-900 border border-gray-800 border-l-2 ${colors[color]} rounded-xl p-5`}>
      <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">{title}</p>
      <p className={`text-2xl font-bold ${colors[color]}`}>{value}</p>
      {sub && (
        <p className="text-xs text-gray-500 mt-1">
          {trend && (
            <span className={trend > 0 ? "text-green-400" : "text-red-400"}>
              {trend > 0 ? "▲" : "▼"} {Math.abs(trend)}%{"  "}
            </span>
          )}
          {sub}
        </p>
      )}
    </div>
  );
}
