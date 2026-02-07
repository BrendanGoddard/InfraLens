import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/utils";
import Link from "next/link";

interface SidebarProps {
  activePath?: string;
}

export function Sidebar({ activePath }: SidebarProps) {
  const navItems = [
    { name: "Dashboard", icon: "dashboard", path: "/dashboard" },
    { name: "Insights", icon: "lightbulb", path: "/insights" },
    { name: "Cloud Accounts", icon: "cloud", path: "/cloud-accounts" },
    { name: "Alerts", icon: "notifications", path: "/alerts", badge: 12 },
    { name: "Settings", icon: "settings", path: "/settings" },
  ];

  return (
    <aside className="w-64 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-background-dark flex flex-col shrink-0">
      <div className="p-6 flex items-center gap-3">
        <div className="bg-primary rounded-lg p-1.5 flex items-center justify-center">
          <Icon name="insights" className="text-white text-2xl" />
        </div>
        <div className="flex flex-col">
          <h1 className="text-xl font-bold leading-tight tracking-tight">InfraLens</h1>
          <p className="text-xs text-slate-500 font-medium">Cloud Cost Optimizer</p>
        </div>
      </div>
      <nav className="flex-1 px-4 space-y-1">
        {navItems.map((item) => (
          <Link
            key={item.path}
            href={item.path}
            className={cn(
              "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors",
              activePath === item.path
                ? "bg-primary/10 text-primary font-semibold"
                : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
            )}
          >
            <Icon name={item.icon} className={cn("text-lg", activePath === item.path && "fill-1")} />
            <span className="flex-1">{item.name}</span>
            {item.badge && (
              <span className="bg-waste-red text-white text-[10px] px-1.5 py-0.5 rounded-full font-bold">
                {item.badge}
              </span>
            )}
          </Link>
        ))}
      </nav>
      <div className="p-4 border-t border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-3 p-2 rounded-lg bg-slate-50 dark:bg-slate-800/50">
          <div className="h-10 w-10 rounded-full bg-slate-300 dark:bg-slate-700 overflow-hidden">
            <img
              alt="User Profile"
              className="h-full w-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBFGDJETEZFQOkN3IenF0KzVaYSO79wzAhlmUNA3d2ag3SVLg29sRfZSIxSpE9COnKKyOWsvUNGIb8xxSF1ukd9W9gqubZu3Kn7cjoI35ADzwhFC5OsxoXCyS_oXzZyfAHJuWWn4iWfB8kWRw_K6MXl7dj8Tbde-y0pDsdAho09hlRuC7xy8eCMJLrMdtPQlJ5mwBVWtDF7jsOZDW3j5QKtWndM4rNwWPmZHy6T1bxg-nHBj7ysq_JcBa8GMI8_hBsegysWFFLKhLQ"
            />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold truncate">Alex Rivera</p>
            <p className="text-xs text-slate-500 truncate">CTO, Enterprise Corp</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
