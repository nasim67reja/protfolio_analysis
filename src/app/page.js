import StatCard from "@/components/StatCard";
import TradeTable from "@/components/TradeTable";
import EquityCurve from "@/components/EquityCurve";

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-white">Dashboard</h1>
          <p className="text-sm text-gray-500 mt-0.5">Overview of your trading performance</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium rounded-lg transition-colors">
          <span>⟳</span> Sync MT5
        </button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total P&L"     value="+$1,450"  sub="Since account start" trend={14.5} color="green" />
        <StatCard title="Win Rate"      value="62%"      sub="31 wins / 19 losses"              color="blue"  />
        <StatCard title="Profit Factor" value="1.84"     sub="Gross profit / gross loss"        color="yellow"/>
        <StatCard title="Max Drawdown"  value="-4.2%"    sub="Peak to trough"                   color="red"   />
      </div>

      <EquityCurve />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Trades" value="50"       sub="Last 90 days"  color="blue"  />
        <StatCard title="Avg R:R"      value="1 : 2.1"  sub="Risk / Reward" color="blue"  />
        <StatCard title="Best Trade"   value="+$216"    sub="XAUUSD BUY"    color="green" />
        <StatCard title="Worst Trade"  value="-$44"     sub="GBPUSD BUY"    color="red"   />
      </div>

      <TradeTable />
    </div>
  );
}
