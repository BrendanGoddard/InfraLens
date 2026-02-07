import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";

export default function LiveDemoPage() {
  return (
    <div className="h-full overflow-hidden text-slate-900 bg-slate-50 theme-demo">
      <div className="bg-primary text-white py-2 px-4 text-center text-sm font-medium relative z-[60]">
        <div className="flex items-center justify-center gap-3">
          <span className="bg-white/20 px-2 py-0.5 rounded text-[10px] uppercase font-bold tracking-wider">Demo Mode</span>
          <span>You are viewing a live demo with sample data.</span>
          <a className="underline underline-offset-4 hover:text-blue-100 font-bold ml-2" href="#">Sign up to connect your own cloud accounts</a>
        </div>
      </div>
      <div className="flex h-[calc(100vh-40px)]">
        <aside className="w-64 bg-white border-r border-slate-200 flex flex-col shrink-0">
          <div className="p-6 flex items-center gap-2.5">
            <div className="bg-primary rounded-lg p-1.5 flex items-center justify-center">
              <Icon name="insights" className="text-white text-xl" />
            </div>
            <span className="text-lg font-extrabold tracking-tight text-slate-900 uppercase">InfraLens</span>
          </div>
          <nav className="flex-1 px-4 space-y-1">
            <a className="flex items-center gap-3 px-3 py-2.5 bg-accent text-primary rounded-lg font-semibold" href="#">
              <Icon name="dashboard" /> Dashboard
            </a>
            <a className="flex items-center gap-3 px-3 py-2.5 text-slate-600 hover:bg-slate-50 rounded-lg font-medium transition-colors" href="#">
              <Icon name="lightbulb" /> Insights
            </a>
            <a className="flex items-center gap-3 px-3 py-2.5 text-slate-600 hover:bg-slate-50 rounded-lg font-medium transition-colors" href="#">
              <Icon name="cloud" /> Cloud Accounts
            </a>
            <a className="flex items-center gap-3 px-3 py-2.5 text-slate-600 hover:bg-slate-50 rounded-lg font-medium transition-colors" href="#">
              <Icon name="notifications" /> Alerts
              <span className="ml-auto bg-red-500 text-white text-[10px] px-1.5 py-0.5 rounded-full">4</span>
            </a>
          </nav>
          <div className="p-4 mt-auto border-t border-slate-100">
            <a className="flex items-center gap-3 px-3 py-2.5 text-slate-600 hover:bg-slate-50 rounded-lg font-medium transition-colors" href="#">
              <Icon name="settings" /> Settings
            </a>
            <div className="mt-4 p-4 bg-slate-900 rounded-xl text-white">
              <p className="text-xs text-slate-400 mb-2">Logged in as</p>
              <p className="text-sm font-semibold truncate">demo-user@company.com</p>
            </div>
          </div>
        </aside>
        <main className="flex-1 overflow-y-auto bg-slate-50 p-8">
          <header className="flex justify-between items-end mb-8">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">Executive Overview</h1>
              <p className="text-slate-500">Real-time optimization metrics across all connected clusters</p>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" className="bg-white"><Icon name="calendar_today" className="mr-2" /> Last 30 Days</Button>
              <Button variant="outline" className="bg-white"><Icon name="download" className="mr-2" /> Export Report</Button>
            </div>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm relative">
              <div className="flex justify-between items-start mb-4">
                <div className="p-2 bg-red-50 rounded-lg">
                  <Icon name="trending_down" className="text-red-600" />
                </div>
                <span className="text-xs font-bold text-red-600 bg-red-50 px-2 py-1 rounded">+12.5% vs LW</span>
              </div>
              <p className="text-sm font-medium text-slate-500">Total Monthly Waste</p>
              <p className="text-3xl font-extrabold text-slate-900 mt-1">$12,450.00</p>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <div className="flex justify-between items-start mb-4">
                <div className="p-2 bg-green-50 rounded-lg">
                  <Icon name="savings" className="text-green-600" />
                </div>
                <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded">-8.2% vs LW</span>
              </div>
              <p className="text-sm font-medium text-slate-500">Realized Savings</p>
              <p className="text-3xl font-extrabold text-slate-900 mt-1">$4,120.30</p>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <div className="flex justify-between items-start mb-4">
                <div className="p-2 bg-blue-50 rounded-lg">
                  <Icon name="cloud_done" className="text-blue-600" />
                </div>
                <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded">94% Health</span>
              </div>
              <p className="text-sm font-medium text-slate-500">Resource Efficiency Score</p>
              <p className="text-3xl font-extrabold text-slate-900 mt-1">78/100</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-bold text-slate-900">Cost Trends (Mock Data)</h3>
                <div className="flex items-center gap-4 text-[10px] text-slate-500 font-medium">
                  <div className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-primary"></span> Actual</div>
                  <div className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-slate-200"></span> Forecast</div>
                </div>
              </div>
              <div className="h-64 flex items-end justify-between gap-2 px-2">
                {[60, 70, 85, 65, 55, 95].map((h, i) => (
                  <div key={i} className="w-full bg-slate-100 rounded-t relative h-full flex items-end">
                    <div className="absolute inset-x-0 bottom-0 bg-primary/40 rounded-t w-full" style={{ height: `${h}%` }}></div>
                    {i === 5 && <div className="absolute inset-x-0 bottom-0 bg-primary rounded-t w-full" style={{ height: "70%" }}></div>}
                  </div>
                ))}
              </div>
              <div className="flex justify-between mt-4 px-2 text-[10px] text-slate-400 font-bold uppercase">
                <span>Oct 14</span><span>Oct 21</span><span>Oct 28</span><span>Nov 04</span><span>Nov 11</span><span className="text-primary">Today</span>
              </div>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <h3 className="font-bold text-slate-900 mb-6">Cloud Spend Breakdown</h3>
              <div className="space-y-6">
                {[
                  { name: "Amazon Web Services", val: "$42,800.00", color: "bg-orange-400", w: "55%" },
                  { name: "Microsoft Azure", val: "$28,150.00", color: "bg-blue-400", w: "35%" },
                  { name: "Google Cloud Platform", val: "$8,420.00", color: "bg-blue-500", w: "10%" },
                ].map((item) => (
                  <div key={item.name}>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="font-semibold text-slate-700">{item.name}</span>
                      <span className="font-bold">{item.val}</span>
                    </div>
                    <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                      <div className={item.color + " h-full rounded-full"} style={{ width: item.w }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
        <aside className="w-80 bg-white border-l border-slate-200 overflow-y-auto shrink-0 hidden xl:block">
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-slate-900">Top Cost Leaks</h3>
              <span className="bg-red-50 text-red-600 text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">Critical</span>
            </div>
            <div className="space-y-4">
              {[
                { name: "Unattached EBS Volumes", sub: "14 volumes found across us-east-1", val: "-$2,400/mo", provider: "AWS", color: "text-orange-600" },
                { name: "Over-provisioned VM", sub: "prod-db-replica-02 (Standard_D16s_v3)", val: "-$1,850/mo", provider: "Azure", color: "text-blue-400" },
                { name: "Idle Load Balancer", sub: "api-gateway-lb (No healthy backends)", val: "-$920/mo", provider: "GCP", color: "text-blue-600" },
                { name: "Old Snapshots", sub: "Snapshots older than 180 days", val: "-$450/mo", provider: "AWS", color: "text-orange-600" },
              ].map((leak) => (
                <div key={leak.name} className="p-4 rounded-xl border border-slate-100 bg-slate-50 hover:bg-white hover:border-primary/20 transition-all cursor-pointer group">
                  <div className="flex justify-between items-start mb-2">
                    <span className={"text-xs font-bold " + leak.color}>{leak.provider}</span>
                    <span className="text-sm font-bold text-red-600">{leak.val}</span>
                  </div>
                  <h4 className="text-sm font-bold text-slate-900 group-hover:text-primary mb-1">{leak.name}</h4>
                  <p className="text-xs text-slate-500">{leak.sub}</p>
                </div>
              ))}
            </div>
            <div className="mt-8">
              <h3 className="font-bold text-slate-900 mb-4">Optimization Progress</h3>
              <div className="bg-blue-50 p-4 rounded-2xl border border-blue-100">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-primary font-bold">65%</div>
                  <div>
                    <p className="text-xs font-bold text-slate-900">Savings Target</p>
                    <p className="text-[10px] text-slate-500">$8k of $12.4k target reached</p>
                  </div>
                </div>
                <div className="w-full bg-blue-200/50 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-primary h-full" style={{ width: "65%" }}></div>
                </div>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
