import { Sidebar } from "@/components/layout/Sidebar";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export default function SettingsPage() {
  return (
    <div className="flex h-screen overflow-hidden bg-background-light dark:bg-background-dark font-display">
      <Sidebar activePath="/settings" />
      <main className="flex-1 overflow-y-auto scroll-smooth">
        <header className="sticky top-0 z-10 flex items-center justify-between px-8 py-4 bg-white/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
          <div>
            <h2 className="text-2xl font-bold">Account Settings</h2>
            <p className="text-sm text-slate-500">Manage your profile, organization, and billing preferences.</p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline">Discard</Button>
            <Button>Save Changes</Button>
          </div>
        </header>

        <div className="p-8 space-y-8 max-w-4xl mx-auto">
          <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 dark:border-slate-800">
              <h3 className="text-lg font-bold">Profile Settings</h3>
              <p className="text-xs text-slate-500">Update your personal information and profile picture.</p>
            </div>
            <div className="p-6 space-y-6">
              <div className="flex items-center gap-6">
                <div className="relative group">
                  <div className="h-20 w-20 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden border-2 border-slate-200 dark:border-slate-700">
                    <img alt="User Profile" className="h-full w-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBFGDJETEZFQOkN3IenF0KzVaYSO79wzAhlmUNA3d2ag3SVLg29sRfZSIxSpE9COnKKyOWsvUNGIb8xxSF1ukd9W9gqubZu3Kn7cjoI35ADzwhFC5OsxoXCyS_oXzZyfAHJuWWn4iWfB8kWRw_K6MXl7dj8Tbde-y0pDsdAho09hlRuC7xy8eCMJLrMdtPQlJ5mwBVWtDF7jsOZDW3j5QKtWndM4rNwWPmZHy6T1bxg-nHBj7ysq_JcBa8GMI8_hBsegysWFFLKhLQ" />
                  </div>
                  <button className="absolute bottom-0 right-0 bg-primary text-white p-1 rounded-full shadow-lg border-2 border-white dark:border-slate-900">
                    <Icon name="edit" className="text-sm" />
                  </button>
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-bold">Your Photo</p>
                  <p className="text-xs text-slate-500">This will be displayed on your profile and mentions.</p>
                  <div className="flex gap-2 mt-2">
                    <button className="text-xs font-bold text-primary hover:underline">Upload New</button>
                    <button className="text-xs font-bold text-waste-red hover:underline">Remove</button>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Full Name</label>
                  <Input defaultValue="Alex Rivera" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Email Address</label>
                  <Input defaultValue="alex.rivera@enterprise.com" />
                </div>
              </div>
            </div>
          </section>

          <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 dark:border-slate-800">
              <h3 className="text-lg font-bold">Organization Details</h3>
              <p className="text-xs text-slate-500">Configure your company identity and default region settings.</p>
            </div>
            <div className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Company Name</label>
                  <Input defaultValue="Enterprise Corp" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Industry</label>
                  <select className="w-full rounded-lg border-slate-200 dark:border-slate-800 dark:bg-slate-900 focus:ring-primary focus:border-primary text-sm p-2.5">
                    <option>Technology & Software</option>
                    <option>Financial Services</option>
                    <option>Healthcare</option>
                    <option>Retail</option>
                  </select>
                </div>
              </div>
            </div>
          </section>

          <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 dark:border-slate-800">
              <h3 className="text-lg font-bold">Notification Preferences</h3>
              <p className="text-xs text-slate-500">Decide how and when you want to be alerted about cost spikes.</p>
            </div>
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {[
                { title: "Daily Digest", desc: "Receive a summary of yesterday's infrastructure waste every morning.", checked: true },
                { title: "Critical Waste Alerts", desc: "Get notified instantly when a single leak exceeds $500/month potential.", checked: true },
                { title: "Compliance Violations", desc: "Alert me when resources are created without mandatory cost tags.", checked: false },
              ].map((pref) => (
                <div key={pref.title} className="p-6 flex items-center justify-between">
                  <div className="flex-1">
                    <p className="text-sm font-bold">{pref.title}</p>
                    <p className="text-xs text-slate-500">{pref.desc}</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" defaultChecked={pref.checked} />
                    <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                  </label>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
