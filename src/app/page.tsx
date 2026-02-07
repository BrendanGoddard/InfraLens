import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Navbar } from "@/components/layout/Navbar";
import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="bg-white text-slate-900 overflow-x-hidden">
      <Navbar />

      <section className="relative pt-32 pb-20 overflow-hidden hero-gradient">
        <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-primary text-xs font-bold mb-6">
            <span className="w-2 h-2 rounded-full bg-blue-500"></span>
            v2.4 Now Live: Real-time GCP Tracking
          </div>
          <h1 className="text-6xl md:text-7xl font-extrabold tracking-tight text-slate-900 mb-6 leading-[1.05]">
            Stop Cloud <span className="text-primary">Bill Shock</span>
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto mb-12 leading-relaxed">
            Detect unused instances, misconfigured clusters, and orphan storage across AWS, GCP, and Azure. Start optimizing in 60 seconds.
          </p>

          <div className="relative group max-w-4xl mx-auto rounded-2xl overflow-hidden shadow-2xl border border-slate-200 bg-slate-900 mb-10">
            <div className="aspect-video relative overflow-hidden">
              <img
                alt="Dashboard Preview"
                className="w-full h-full object-cover opacity-60"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCVkDmQarvVlbTG0i7XY88EvWgGFuWPTrCHCAuRSwJget9Ib-p7o5yzq8-9pjNqLDu-wEYW7hy-Y3etidvGkw-F5j9LJWyyifVtpQzlmnB1uGNaUZtzvKaNCmL97XkxtDmIqoadD0PJdpJs04PWnqzd5WwEKVirne_AI7DJt_TyrLgULe12PFBke2TCHPf_2__J7V-uxSRAtwGO_D3Cabsgv33T-osAhzJ2KNzx4ablMwMpljB9FZSVu_XneM3IB9diZcQGNfD1sjo"
              />
              <div className="absolute inset-0 video-overlay flex items-center justify-center">
                <button className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform duration-300">
                  <Icon name="play_arrow" className="text-primary text-4xl leading-none ml-1" />
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center gap-4">
            <Link href="/demo">
              <Button size="xl" className="flex items-center gap-3">
                Start with a Demo Account
                <Icon name="arrow_forward" />
              </Button>
            </Link>
            <p className="text-sm text-slate-400 font-medium">No credit card, no sign-up, just data.</p>
          </div>
        </div>
      </section>

      <div className="py-12 border-y border-slate-100 bg-slate-50/50">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-center text-xs font-bold uppercase tracking-widest text-slate-400 mb-8">Trusted by cloud-native engineering teams</p>
          <div className="flex flex-wrap justify-center items-center gap-12 opacity-40 grayscale">
            <div className="flex items-center gap-2"><Icon name="cloud" className="text-3xl" /><span className="text-xl font-bold">CloudScale</span></div>
            <div className="flex items-center gap-2"><Icon name="dns" className="text-3xl" /><span className="text-xl font-bold">NodeForce</span></div>
            <div className="flex items-center gap-2"><Icon name="storage" className="text-3xl" /><span className="text-xl font-bold">DataVault</span></div>
            <div className="flex items-center gap-2"><Icon name="hub" className="text-3xl" /><span className="text-xl font-bold">ConnectIQ</span></div>
          </div>
        </div>
      </div>

      <section className="py-24 bg-white relative" id="calculator">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-extrabold text-slate-900 mb-6">How much are you <br/><span className="text-waste-red underline decoration-4 underline-offset-8">leaving on the table?</span></h2>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                Most enterprises waste 32% of their cloud budget. Use our interactive calculator to see your potential savings before you even connect your accounts.
              </p>
              <ul className="space-y-4">
                <li className="flex items-center gap-3 text-slate-700 font-medium">
                  <Icon name="check_circle" className="text-green-500" />
                  Identify unattached EBS volumes
                </li>
                <li className="flex items-center gap-3 text-slate-700 font-medium">
                  <Icon name="check_circle" className="text-green-500" />
                  Right-size overprovisioned RDS instances
                </li>
                <li className="flex items-center gap-3 text-slate-700 font-medium">
                  <Icon name="check_circle" className="text-green-500" />
                  Automate scheduled start/stop of dev environments
                </li>
              </ul>
            </div>
            <div className="bg-slate-900 rounded-3xl p-8 shadow-2xl text-white">
              <h3 className="text-xl font-bold mb-8">Potential Savings Calculator</h3>
              <div className="space-y-8">
                <div>
                  <div className="flex justify-between mb-4">
                    <label className="text-sm font-semibold text-slate-400 uppercase tracking-wider">Monthly Cloud Spend</label>
                    <span className="text-accent font-bold">$25,000</span>
                  </div>
                  <input className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-primary" max="100000" min="1000" step="1000" type="range" defaultValue="25000"/>
                </div>
                <div>
                  <div className="flex justify-between mb-4">
                    <label className="text-sm font-semibold text-slate-400 uppercase tracking-wider">Number of Instances</label>
                    <span className="text-accent font-bold">142</span>
                  </div>
                  <input className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-primary" max="1000" min="10" step="10" type="range" defaultValue="142"/>
                </div>
                <div className="p-6 rounded-2xl bg-white/5 border border-white/10 mt-10">
                  <div className="flex items-end justify-between">
                    <div>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Estimated Monthly Waste</p>
                      <p className="text-4xl font-extrabold text-white tracking-tight">$8,250<span className="text-waste-red">*</span></p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-bold text-green-400 uppercase tracking-widest mb-1">ROI Potential</p>
                      <p className="text-2xl font-bold text-green-400">12x</p>
                    </div>
                  </div>
                </div>
                <Button className="w-full py-4 bg-primary text-white rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-primary/20">
                  Get Your Detailed Audit
                </Button>
                <p className="text-[10px] text-center text-slate-500 italic">*Based on industry averages for mid-market engineering teams.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-12 text-center">
          <div>
            <p className="text-5xl font-extrabold text-slate-900 mb-2">32%</p>
            <p className="text-slate-500 font-medium">Average savings identified</p>
          </div>
          <div>
            <p className="text-5xl font-extrabold text-slate-900 mb-2">60s</p>
            <p className="text-slate-500 font-medium">Time to first insight</p>
          </div>
          <div>
            <p className="text-5xl font-extrabold text-slate-900 mb-2">$500M+</p>
            <p className="text-slate-500 font-medium">Wasted spend detected</p>
          </div>
        </div>
      </section>

      <footer className="bg-slate-900 text-white pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-primary rounded-lg p-1.5 flex items-center justify-center">
                  <Icon name="insights" className="text-white text-2xl" />
                </div>
                <span className="text-xl font-bold tracking-tight">InfraLens</span>
              </div>
              <p className="text-slate-400 max-w-sm mb-8">
                The world&apos;s most intuitive cloud cost intelligence platform. Built for engineers, loved by finance.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-6">Product</h4>
              <ul className="space-y-4 text-slate-400 text-sm">
                <li><a className="hover:text-white" href="#">Cloud Audit</a></li>
                <li><a className="hover:text-white" href="#">Cost Explorer</a></li>
                <li><a className="hover:text-white" href="#">Automation Rules</a></li>
                <li><a className="hover:text-white" href="#">Integrations</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6">Company</h4>
              <ul className="space-y-4 text-slate-400 text-sm">
                <li><a className="hover:text-white" href="#">About Us</a></li>
                <li><a className="hover:text-white" href="#">Privacy</a></li>
                <li><a className="hover:text-white" href="#">Terms</a></li>
                <li><a className="hover:text-white" href="#">Support</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
            <p>© 2024 InfraLens Inc. All rights reserved.</p>
            <div className="flex gap-6">
              <a className="hover:text-white transition-colors" href="#">Twitter</a>
              <a className="hover:text-white transition-colors" href="#">LinkedIn</a>
              <a className="hover:text-white transition-colors" href="#">GitHub</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
