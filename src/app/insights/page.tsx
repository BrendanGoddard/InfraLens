import { Sidebar } from "@/components/layout/Sidebar";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Input } from "@/components/ui/Input";

export default function InsightsPage() {
  const insights = [
    { title: "Right-size m5.xlarge instances", provider: "AWS", desc: "Three instances in 'production-east' have consistently stayed below 10% CPU utilization for 30 days. Recommend migrating to t3.medium.", savings: "+$940.00", icon: "memory", color: "orange", count: 3 },
    { title: "Cleanup Unattached EBS Volumes", provider: "AWS", desc: "Detected 32 SSD volumes (gp2) that are not attached to any EC2 instance. These are incurring costs without providing value.", savings: "+$850.00", icon: "storage", color: "orange", count: 32 },
    { title: "Idle Cloud SQL Instances", provider: "GCP", desc: "Found 4 development databases with zero active connections and 0% I/O activity for the last 14 days. Consider snapshotting and deleting.", savings: "+$1,200.00", icon: "database", color: "blue", count: 4 },
    { title: "Release Orphaned Static IPs", provider: "Azure", desc: "15 Reserved IP addresses are not associated with any active gateways or load balancers. Releasing these avoids hourly reservation fees.", savings: "+$210.00", icon: "public", color: "blue", count: 15 },
    { title: "Upgrade to Graviton Instances", provider: "AWS", desc: "Recommended 20% cost reduction by switching compatible web-tier workloads from m5 to m6g (Graviton2) instances.", savings: "+$450.00", icon: "memory", color: "orange", count: 12 },
    { title: "Purge Old Snapshots", provider: "GCP", desc: "Found 145 snapshots older than 90 days across multiple projects. Estimated storage savings if deleted or moved to Coldline.", savings: "+$600.00", icon: "history", color: "blue", count: 145 },
  ];

  return (
    <div className="flex h-screen overflow-hidden bg-background-light dark:bg-background-dark font-plus">
      <Sidebar activePath="/insights" />
      <main className="flex-1 overflow-y-auto scroll-smooth">
        <header className="sticky top-0 z-10 bg-white/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 px-8 py-4">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold">Optimization Insights</h2>
              <p className="text-sm text-slate-500">Actionable recommendations to reduce your cloud footprint.</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-lg">
                <button className="px-3 py-1.5 text-xs font-semibold rounded-md bg-white shadow-sm">All Providers</button>
                <button className="px-3 py-1.5 text-xs font-semibold rounded-md text-slate-500 hover:text-slate-700">AWS</button>
                <button className="px-3 py-1.5 text-xs font-semibold rounded-md text-slate-500 hover:text-slate-700">GCP</button>
                <button className="px-3 py-1.5 text-xs font-semibold rounded-md text-slate-500 hover:text-slate-700">Azure</button>
              </div>
              <div className="relative">
                <Icon name="search" className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-lg" />
                <Input className="pl-10 pr-4 py-2 w-64 border-none bg-slate-100" placeholder="Search resources or IDs..." />
              </div>
            </div>
          </div>
        </header>

        <div className="p-8 max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Sort by:</span>
                <select className="bg-transparent border-none text-sm font-semibold text-primary focus:ring-0 cursor-pointer">
                  <option>Highest Savings</option>
                  <option>Resource Name</option>
                  <option>Category</option>
                </select>
              </div>
              <div className="h-4 w-[1px] bg-slate-200"></div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Impact:</span>
                <Badge variant="error" className="flex items-center gap-1.5 px-3 py-1 rounded-full">
                  <span className="w-2 h-2 rounded-full bg-waste-red"></span> High
                </Badge>
              </div>
            </div>
            <p className="text-sm text-slate-500">Showing <strong>24</strong> active recommendations</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {insights.map((insight) => (
              <div key={insight.title} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow group">
                <div className="flex justify-between items-start mb-4">
                  <div className={"p-2 rounded-lg " + (insight.color === "orange" ? "bg-orange-100" : "bg-blue-100")}>
                    <Icon name={insight.icon} className={insight.color === "orange" ? "text-orange-600" : "text-blue-600"} />
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">Monthly Savings</span>
                    <span className="text-xl font-bold text-success-green">{insight.savings}</span>
                  </div>
                </div>
                <div className="mb-6">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-lg font-bold group-hover:text-primary transition-colors">{insight.title}</h3>
                    <Badge variant={insight.color === "orange" ? "warning" : "primary"}>{insight.provider}</Badge>
                  </div>
                  <p className="text-sm text-slate-500 leading-relaxed">{insight.desc}</p>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
                  <span className="text-xs text-slate-400 font-medium">{insight.count} Resources affected</span>
                  <Button variant="ghost" className="text-primary font-bold flex items-center gap-1">
                    View Details <Icon name="chevron_right" className="text-sm" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 pt-8 border-t border-slate-200 flex items-center justify-between">
            <Button variant="outline">Previous</Button>
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 bg-primary text-white rounded text-sm font-bold cursor-pointer">1</span>
              <span className="px-3 py-1 text-slate-500 text-sm font-bold cursor-pointer hover:bg-slate-100 rounded">2</span>
              <span className="px-3 py-1 text-slate-500 text-sm font-bold cursor-pointer hover:bg-slate-100 rounded">3</span>
              <span className="text-slate-400 px-1">...</span>
              <span className="px-3 py-1 text-slate-500 text-sm font-bold cursor-pointer hover:bg-slate-100 rounded">8</span>
            </div>
            <Button variant="outline">Next</Button>
          </div>
        </div>
      </main>
    </div>
  );
}
