import { cn } from "@/lib/utils";
import { Sidebar } from "@/components/layout/Sidebar";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Input } from "@/components/ui/Input";

export default function CloudAccountsPage() {
  const accounts = [
    { name: "Production-Main", id: "8492-4920-1122", provider: "AWS", status: "Connected", spend: "$12,400", providerColor: "orange" },
    { name: "Data-Lake-GCP", id: "infra-lens-prod-99", provider: "Google Cloud", status: "Syncing", spend: "$8,200", providerColor: "blue" },
    { name: "Azure-Legacy-Apps", id: "subs-22-ff-aa-00", provider: "Microsoft Azure", status: "Connected", spend: "$4,150", providerColor: "blue" },
  ];

  return (
    <div className="flex h-screen overflow-hidden bg-background-light dark:bg-background-dark">
      <Sidebar activePath="/cloud-accounts" />
      <main className="flex-1 overflow-y-auto scroll-smooth">
        <header className="sticky top-0 z-10 flex items-center justify-between px-8 py-4 bg-white/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
          <div>
            <h2 className="text-2xl font-bold">Cloud Accounts</h2>
            <p className="text-sm text-slate-500">Manage connections and sync status across your cloud infrastructure.</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative">
              <Icon name="search" className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-lg" />
              <Input className="pl-10 pr-4 py-2 w-64 border-none bg-slate-100" placeholder="Search accounts..." />
            </div>
            <Button className="flex items-center gap-2">
              <Icon name="add" className="text-lg" />
              Add Account
            </Button>
          </div>
        </header>

        <div className="p-8 space-y-8 max-w-7xl mx-auto">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <h3 className="font-bold text-lg">Connected Accounts</h3>
              <span className="text-xs font-medium px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded text-slate-500">4 Accounts Active</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-800/50 text-slate-500 text-xs font-bold uppercase tracking-wider">
                    <th className="px-6 py-4">Account Name</th>
                    <th className="px-6 py-4">Provider</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4">Total Managed Spend</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {accounts.map((account) => (
                    <tr key={account.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="font-semibold text-sm">{account.name}</div>
                        <div className="text-[10px] text-slate-400">ID: {account.id}</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <div className={cn(
                            "w-6 h-6 rounded flex items-center justify-center shrink-0",
                            account.providerColor === "orange" ? "bg-orange-100" : "bg-blue-100"
                          )}>
                            <Icon name="cloud" className={cn(
                              "text-sm",
                              account.providerColor === "orange" ? "text-orange-600" : "text-blue-600"
                            )} />
                          </div>
                          <span className="text-sm font-medium">{account.provider}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <Badge variant={account.status === "Connected" ? "success" : "primary"}>
                          <span className={cn("w-1.5 h-1.5 rounded-full",
                            account.status === "Connected" ? "bg-success-green" : "bg-primary animate-pulse"
                          )}></span>
                          {account.status}
                        </Badge>
                      </td>
                      <td className="px-6 py-4 text-sm font-bold">{account.spend}<span className="text-slate-400 font-normal">/mo</span></td>
                      <td className="px-6 py-4 text-right">
                        <button className="text-slate-400 hover:text-primary transition-colors">
                          <Icon name="more_vert" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <Icon name="add_link" className="text-slate-400" />
              <h3 className="font-bold text-lg">Connect New Provider</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { name: "AWS", color: "orange", desc: "Connect your Amazon Web Services accounts via IAM Role or CloudFormation." },
                { name: "Google Cloud", color: "blue", desc: "Integrate GCP projects using Service Account JSON or Workload Identity." },
                { name: "Microsoft Azure", color: "blue", desc: "Link Azure Subscriptions through a registered Enterprise Application." },
              ].map((provider) => (
                <div key={provider.name} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 rounded-xl shadow-sm hover:border-primary/50 transition-all group cursor-pointer">
                  <div className={cn(
                    "w-12 h-12 rounded-lg flex items-center justify-center mb-6",
                    provider.color === "orange" ? "bg-orange-50 dark:bg-orange-900/20" : "bg-blue-50 dark:bg-blue-900/20"
                  )}>
                    <Icon name="cloud" className={cn(
                      "text-3xl",
                      provider.color === "orange" ? "text-orange-600" : "text-blue-600"
                    )} />
                  </div>
                  <h4 className="text-xl font-bold mb-2">{provider.name}</h4>
                  <p className="text-sm text-slate-500 mb-6">{provider.desc}</p>
                  <Button variant="outline" className="w-full py-2 bg-slate-100 group-hover:bg-primary group-hover:text-white transition-all">
                    Connect {provider.name === "Google Cloud" ? "GCP" : provider.name === "Microsoft Azure" ? "Azure" : provider.name}
                  </Button>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-slate-900 text-white rounded-xl p-8 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
            <Icon name="help_center" className="absolute -right-8 -bottom-8 text-9xl opacity-10" />
            <div className="relative z-10">
              <h4 className="text-xl font-bold mb-1">Need help with onboarding?</h4>
              <p className="text-slate-400 text-sm">Check our documentation for step-by-step guides on cross-account permissions.</p>
            </div>
            <div className="flex gap-4 relative z-10">
              <Button variant="outline" className="bg-slate-800 text-white border-none hover:bg-slate-700 px-6">Documentation</Button>
              <Button className="px-6">Contact Support</Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
