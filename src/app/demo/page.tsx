import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import Link from "next/link";

export default function DemoLandingPage() {
  return (
    <div className="font-sans">
      <nav className="absolute top-0 left-0 right-0 z-50 py-6 px-8 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="bg-primary rounded-lg p-1.5 flex items-center justify-center">
            <Icon name="insights" className="text-white text-xl" />
          </div>
          <span className="text-white font-bold text-xl tracking-tight">InfraLens</span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          <a className="text-slate-300 hover:text-white transition-colors text-sm font-medium" href="#how-it-works">How it Works</a>
          <Link href="/signin">
            <Button variant="outline" className="bg-white/10 hover:bg-white/20 text-white border-white/10 rounded-full">Sign In</Button>
          </Link>
        </div>
      </nav>

      <header className="relative hero-gradient pt-32 pb-24 md:pt-48 md:pb-40 overflow-hidden bg-slate-900">
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-30 pointer-events-none">
          <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px]"></div>
          <div className="absolute bottom-[20%] right-[10%] w-[400px] h-[400px] bg-accent/20 rounded-full blur-[100px]"></div>
        </div>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative z-10">
              <h1 className="text-5xl lg:text-7xl font-extrabold text-white leading-[1.1] mb-6 tracking-tight">
                See your cloud waste <br/><span className="text-primary">in 30 seconds.</span>
              </h1>
              <p className="text-xl text-slate-400 mb-10 leading-relaxed max-w-lg">
                Stop guessing about your cloud costs. Experience how InfraLens scans AWS, GCP, and Azure to find hidden savings without a single line of code.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/live-demo">
                  <Button size="xl" className="group flex items-center gap-2">
                    Launch Interactive Demo
                    <Icon name="arrow_forward" className="group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <Button variant="outline" size="xl" className="text-white border-white/20 hover:bg-white/5">
                  Talk to Sales
                </Button>
              </div>
            </div>
            <div className="relative z-10">
              <div className="bg-slate-800 rounded-2xl border border-slate-700 overflow-hidden shadow-2xl">
                <div className="bg-slate-900 px-4 py-3 border-b border-slate-700 flex items-center gap-4">
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-slate-700"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-slate-700"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-slate-700"></div>
                  </div>
                  <div className="bg-slate-800 rounded px-3 py-1 flex items-center gap-2">
                    <Icon name="lock" className="text-[10px] text-slate-500" />
                    <span className="text-[10px] text-slate-400 font-mono">demo.infralens.io/dashboard</span>
                  </div>
                </div>
                <div className="bg-[#f8fafc] p-6 aspect-video">
                  <div className="grid grid-cols-3 gap-4 mb-6">
                    <div className="h-24 bg-white rounded-xl border border-slate-100 shadow-sm p-3">
                      <div className="w-1/3 h-2 bg-slate-100 rounded mb-2"></div>
                      <div className="w-2/3 h-6 bg-slate-200 rounded"></div>
                    </div>
                    <div className="h-24 bg-white rounded-xl border border-slate-100 shadow-sm p-3">
                      <div className="w-1/3 h-2 bg-slate-100 rounded mb-2"></div>
                      <div className="w-2/3 h-6 bg-green-100 rounded"></div>
                    </div>
                    <div className="h-24 bg-white rounded-xl border border-slate-100 shadow-sm p-3 border-l-4 border-l-red-500">
                      <div className="w-1/3 h-2 bg-slate-100 rounded mb-2"></div>
                      <div className="w-2/3 h-6 bg-red-50 rounded"></div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="h-40 bg-white rounded-xl border border-slate-100 shadow-sm p-3">
                      <div className="w-1/4 h-2 bg-slate-100 rounded mb-4"></div>
                      <div className="space-y-2">
                        <div className="w-full h-12 bg-slate-50 rounded"></div>
                        <div className="w-full h-12 bg-slate-50 rounded"></div>
                      </div>
                    </div>
                    <div className="h-40 bg-white rounded-xl border border-slate-100 shadow-sm p-3">
                      <div className="w-1/4 h-2 bg-slate-100 rounded mb-4"></div>
                      <div className="flex items-end gap-2 h-20 px-2">
                        <div className="flex-1 bg-blue-100 rounded-t h-1/2"></div>
                        <div className="flex-1 bg-blue-200 rounded-t h-3/4"></div>
                        <div className="flex-1 bg-primary rounded-t h-1/3"></div>
                        <div className="flex-1 bg-blue-400 rounded-t h-full"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <section className="py-24 bg-white" id="how-it-works">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl mb-4">Three steps to full visibility</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">Get a complete audit of your multi-cloud infrastructure in minutes, not days.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-12 relative">
            <div className="relative flex flex-col items-center text-center group">
              <div className="w-16 h-16 bg-blue-50 text-primary rounded-2xl flex items-center justify-center mb-6 border border-blue-100 group-hover:scale-110 transition-transform">
                <Icon name="cloud_sync" className="text-3xl font-bold" />
              </div>
              <div className="absolute top-8 left-1/2 w-full h-[2px] bg-slate-100 hidden md:block -z-10 translate-x-12"></div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">1. Connect Accounts</h3>
              <p className="text-slate-600">Securely link your AWS, GCP, or Azure accounts with read-only IAM roles. No agents required.</p>
            </div>
            <div className="relative flex flex-col items-center text-center group">
              <div className="w-16 h-16 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mb-6 border border-indigo-100 group-hover:scale-110 transition-transform">
                <Icon name="search_insights" className="text-3xl font-bold" />
              </div>
              <div className="absolute top-8 left-1/2 w-full h-[2px] bg-slate-100 hidden md:block -z-10 translate-x-12"></div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">2. Auto-Discovery</h3>
              <p className="text-slate-600">Our engine automatically identifies idle instances, unattached disks, and oversized clusters.</p>
            </div>
            <div className="relative flex flex-col items-center text-center group">
              <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mb-6 border border-emerald-100 group-hover:scale-110 transition-transform">
                <Icon name="payments" className="text-3xl font-bold" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">3. Save instantly</h3>
              <p className="text-slate-600">Get a prioritized list of actionable recommendations that can save you up to 30% monthly.</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-slate-50 py-12 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-2">
              <div className="bg-primary/10 rounded-lg p-1.5 flex items-center justify-center">
                <Icon name="insights" className="text-primary text-xl" />
              </div>
              <span className="text-slate-900 font-bold text-xl tracking-tight">InfraLens</span>
            </div>
            <div className="flex gap-8 text-sm font-medium text-slate-500">
              <a className="hover:text-primary transition-colors" href="#">Documentation</a>
              <a className="hover:text-primary transition-colors" href="#">Privacy</a>
              <a className="hover:text-primary transition-colors" href="#">Terms</a>
              <a className="hover:text-primary transition-colors" href="#">Security</a>
            </div>
            <p className="text-sm text-slate-400">© 2024 InfraLens. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
