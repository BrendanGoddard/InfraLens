import { Sidebar } from "@/components/layout/Sidebar";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

export default function AlertsPage() {
  const alerts = [
    {
      id: 1,
      severity: "Critical",
      title: "Unexpected Spike in S3 Data Transfer",
      time: "12 mins ago",
      desc: "Outbound data transfer for bucket prod-assets-us-east-1 has increased by 450% in the last 2 hours.",
      provider: "AWS Account: 829-102-12",
      impact: "+$140/day",
      icon: "error",
      color: "waste-red"
    },
    {
      id: 2,
      severity: "Warning",
      title: "Idle RDS Instance Detected",
      time: "2 hours ago",
      desc: "Database staging-db-01 has shown 0% CPU utilization for 7 consecutive days.",
      provider: "GCP Project: marketing-backend-v2",
      impact: "Savings: $340.00/mo",
      icon: "warning",
      color: "warning-amber"
    },
    {
      id: 3,
      severity: "Info",
      title: "New Savings Plan Available",
      time: "5 hours ago",
      desc: "Based on your last 30 days of Azure Compute usage, a 1-year Reserved Instance could save you up to 32% on current rates.",
      provider: "Azure Subscription: Corp-Production",
      icon: "info",
      color: "info-blue"
    }
  ];

  return (
    <div className="flex h-screen overflow-hidden bg-background-light dark:bg-background-dark">
      <Sidebar activePath="/alerts" />
      <main className="flex-1 overflow-y-auto scroll-smooth">
        <header className="sticky top-0 z-10 bg-white/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
          <div className="px-8 py-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold">Alerts & Notifications</h2>
                <p className="text-sm text-slate-500">Monitor cost anomalies and infrastructure warnings across all providers.</p>
              </div>
              <div className="flex items-center gap-3">
                <button className="p-2 text-slate-400 hover:text-slate-600 transition-colors">
                  <Icon name="filter_list" />
                </button>
                <Button className="flex items-center gap-2">
                  <Icon name="settings_suggest" className="text-lg" />
                  Alert Settings
                </Button>
              </div>
            </div>
            <div className="flex border-b border-slate-200 dark:border-slate-800">
              <button className="px-6 py-3 text-sm font-semibold border-b-2 border-primary text-primary">
                Active Alerts <span className="ml-2 px-1.5 py-0.5 bg-primary/10 rounded text-xs">12</span>
              </button>
              <button className="px-6 py-3 text-sm font-medium text-slate-500 hover:text-slate-700 transition-colors">History</button>
              <button className="px-6 py-3 text-sm font-medium text-slate-500 hover:text-slate-700 transition-colors">Suppressed</button>
            </div>
          </div>
        </header>

        <div className="p-8 max-w-5xl mx-auto space-y-4">
          {alerts.map((alert) => (
            <div key={alert.id} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow group">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center shrink-0">
                  <Icon name={alert.icon} className={
                    alert.severity === "Critical" ? "text-waste-red" :
                    alert.severity === "Warning" ? "text-warning-amber" : "text-info-blue"
                  } />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <Badge variant={alert.severity === "Critical" ? "error" : alert.severity === "Warning" ? "warning" : "info"}>
                        {alert.severity}
                      </Badge>
                      <h3 className="font-bold text-slate-900 dark:text-white">{alert.title}</h3>
                    </div>
                    <span className="text-xs text-slate-400">{alert.time}</span>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
                    {alert.desc}
                  </p>
                  <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
                    <div className="flex items-center gap-4 text-xs text-slate-500">
                      <span className="flex items-center gap-1.5"><Icon name="cloud" className="text-sm" /> {alert.provider}</span>
                      {alert.impact && <span className="flex items-center gap-1.5"><Icon name="attach_money" className="text-sm" /> {alert.impact}</span>}
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="sm">Snooze</Button>
                      <Button size="sm">Take Action</Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
          <div className="py-10 text-center">
            <Button variant="outline">Load More History</Button>
          </div>
        </div>
      </main>
    </div>
  );
}
