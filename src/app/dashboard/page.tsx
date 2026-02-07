import { Sidebar } from "@/components/layout/Sidebar";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Input } from "@/components/ui/Input";

export default function DashboardPage() {
  return (
    <div className="flex h-screen overflow-hidden bg-background-light dark:bg-background-dark font-plus theme-executive">
      <Sidebar activePath="/dashboard" />
      <main className="flex-1 overflow-y-auto scroll-smooth">
        <header className="sticky top-0 z-10 flex items-center justify-between px-8 py-4 bg-white/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
          <div>
            <h2 className="text-2xl font-bold">Executive Dashboard</h2>
            <p className="text-sm text-slate-500">Real-time overview of infrastructure waste and opportunities.</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative">
              <Icon name="search" className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-lg" />
              <Input className="pl-10 pr-4 py-2 w-64 border-none bg-slate-100" placeholder="Search resources..." />
            </div>
            <Button variant="outline" className="flex items-center gap-2">
              <Icon name="calendar_today" className="text-lg" />
              Last 30 Days
            </Button>
            <Button className="flex items-center gap-2">
              <Icon name="download" className="text-lg" />
              Export Report
            </Button>
          </div>
        </header>

        <div className="p-8 space-y-8 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-8 flex flex-col justify-between shadow-sm relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-8 opacity-5">
                <Icon name="trending_up" className="text-9xl text-waste-red" />
              </div>
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm font-bold text-slate-500 uppercase tracking-wider">Total Monthly Waste</span>
                  <Badge variant="error" className="flex items-center gap-1">
                    <Icon name="warning" className="text-sm" />
                    Critical Attention
                  </Badge>
                </div>
                <div className="flex items-end gap-3">
                  <h3 className="text-6xl font-black text-waste-red tracking-tighter">$4,250<span className="text-2xl text-slate-400 font-medium tracking-normal">/mo</span></h3>
                  <div className="mb-2">
                    <span className="text-waste-red font-bold flex items-center">
                      <Icon name="north" /> 12%
                    </span>
                    <p className="text-xs text-slate-500">vs. last month</p>
                  </div>
                </div>
              </div>
              <div className="mt-8 flex gap-4">
                <div className="flex-1 bg-slate-50 dark:bg-slate-800 rounded-lg p-4">
                  <p className="text-xs text-slate-500 font-medium mb-1">Detected Leaks</p>
                  <p className="text-xl font-bold">24 Resources</p>
                </div>
                <div className="flex-1 bg-slate-50 dark:bg-slate-800 rounded-lg p-4">
                  <p className="text-xs text-slate-500 font-medium mb-1">Savings Potential</p>
                  <p className="text-xl font-bold text-success-green">$51,000/yr</p>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-sm">
              <h4 className="text-lg font-bold mb-6">Cloud Spend Mix</h4>
              <div className="space-y-6">
                {[
                  { name: "AWS", val: "$12,400", color: "bg-orange-400", w: "50%" },
                  { name: "GCP", val: "$8,200", color: "bg-blue-500", w: "33%" },
                  { name: "Azure", val: "$4,150", color: "bg-blue-400", w: "17%" },
                ].map((item) => (
                  <div key={item.name} className="space-y-2">
                    <div className="flex justify-between text-sm font-medium">
                      <span className="flex items-center gap-2">
                        <span className={ "w-3 h-3 rounded-full " + item.color }></span>
                        {item.name}
                      </span>
                      <span>{item.val}</span>
                    </div>
                    <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                      <div className={ "h-full rounded-full " + item.color } style={{ width: item.w }}></div>
                    </div>
                  </div>
                ))}
                <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                  <p className="text-xs text-center text-slate-400">Total Multi-Cloud Spend: <strong>$24,750</strong></p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
            <div className="xl:col-span-2 space-y-6">
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-sm">
                <div className="flex items-center justify-between mb-8">
                  <h4 className="text-lg font-bold">Waste Distribution by Provider</h4>
                  <div className="flex gap-2">
                    <span className="px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded text-xs font-medium cursor-pointer">By Service</span>
                    <span className="px-2 py-1 bg-primary text-white rounded text-xs font-medium cursor-pointer">By Provider</span>
                  </div>
                </div>
                <div className="h-64 flex items-end justify-between gap-4 px-4">
                  {[
                    { label: "AWS", color: "bg-orange-400", h: "70%", val: "$2,100" },
                    { label: "GCP", color: "bg-blue-500", h: "45%", val: "$1,250" },
                    { label: "Azure", color: "bg-blue-400", h: "30%", val: "$900" },
                  ].map((bar) => (
                    <div key={bar.label} className="w-full flex flex-col items-center gap-3">
                      <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-t-lg relative group h-48 flex items-end">
                        <div className={ "w-full rounded-t-lg transition-all " + bar.color } style={{ height: bar.h }}></div>
                        <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-800 text-white text-[10px] px-2 py-1 rounded">
                          {bar.val}
                        </div>
                      </div>
                      <span className="text-xs font-semibold">{bar.label}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-primary p-6 rounded-xl text-white shadow-lg shadow-primary/30 relative overflow-hidden">
                  <Icon name="bolt" className="absolute -right-4 -bottom-4 text-9xl opacity-10" />
                  <h5 className="text-lg font-bold mb-2">Automated Cleanup</h5>
                  <p className="text-sm opacity-90 mb-4">You have 12 idle volumes that can be safely deleted using our auto-remediation scripts.</p>
                  <Button className="bg-white text-primary hover:bg-slate-100 border-none">Run Remediation</Button>
                </div>
                <div className="bg-slate-900 p-6 rounded-xl text-white border border-slate-800 shadow-sm relative overflow-hidden">
                  <Icon name="policy" className="absolute -right-4 -bottom-4 text-9xl opacity-10" />
                  <h5 className="text-lg font-bold mb-2">Policy Compliance</h5>
                  <p className="text-sm opacity-90 mb-4">3 cloud accounts are currently violating cost-tagging policies. Tagging allows for better attribution.</p>
                  <Button className="bg-slate-700 hover:bg-slate-600 border-none">Fix Compliance</Button>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-sm flex flex-col overflow-hidden">
              <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <h4 className="text-lg font-bold">Top Cost Leaks</h4>
                <a className="text-xs font-bold text-primary hover:underline" href="#">View All</a>
              </div>
              <div className="flex-1 divide-y divide-slate-100 dark:divide-slate-800">
                {[
                  { name: "Unattached EBS Volumes", sub: "32 volumes idle for > 30 days", val: "$850", icon: "storage", color: "text-orange-600", bg: "bg-orange-100" },
                  { name: "Idle RDS Instances", sub: "Dev database instances (0% CPU)", val: "$1,200", icon: "dns", color: "text-blue-600", bg: "bg-blue-100" },
                  { name: "Underutilized EC2 (m5.xl)", sub: "Over-provisioned memory", val: "$940", icon: "memory", color: "text-indigo-600", bg: "bg-indigo-100" },
                  { name: "Orphaned Elastic IPs", sub: "15 IPs with no association", val: "$210", icon: "public", color: "text-red-600", bg: "bg-red-100" },
                  { name: "Unused Azure App Services", sub: "Legacy staging environments", val: "$650", icon: "cloud_off", color: "text-teal-600", bg: "bg-teal-100" },
                ].map((leak) => (
                  <div key={leak.name} className="p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors flex items-center gap-4">
                    <div className={ "h-10 w-10 rounded flex items-center justify-center shrink-0 " + leak.bg }>
                      <Icon name={leak.icon} className={leak.color} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold truncate">{leak.name}</p>
                      <p className="text-xs text-slate-500 truncate">{leak.sub}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-waste-red">{leak.val}</p>
                      <p className="text-[10px] text-slate-400">Monthly</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-4 bg-slate-50 dark:bg-slate-800/30 text-center">
                <p className="text-xs font-medium text-slate-500 italic">Total leakage detected across 3 platforms.</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
