import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Navbar } from "@/components/layout/Navbar";
import Link from "next/link";

export default function TakeControlPage() {
  return (
    <div className="bg-white text-slate-900 min-h-screen">
      <Navbar />
      <header className="hero-gradient pt-16 pb-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 mb-6">
            Take Control of Your <br/><span className="text-primary">Cloud Spend</span>
          </h1>
          <p className="max-w-2xl mx-auto text-xl text-slate-600 leading-relaxed">
            Connect your AWS, GCP, and Azure accounts in minutes. Detect wasted resources and realize instant ROI with automated cost-saving recommendations.
          </p>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="w-full lg:w-3/4 relative">
              <div className="aspect-video bg-slate-900 rounded-2xl overflow-hidden border-8 border-slate-100 video-glow relative group cursor-pointer">
                <div className="absolute inset-0 bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4 border border-primary/30 group-hover:scale-110 transition-transform">
                      <Icon name="play_arrow" className="text-primary text-5xl fill-1" />
                    </div>
                    <p className="text-white/60 font-medium tracking-wide">Watch the 2-minute demo</p>
                  </div>
                </div>
                <div className="absolute top-4 left-4 right-4 flex justify-between opacity-40">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  </div>
                  <div className="h-2 w-32 bg-slate-700 rounded-full"></div>
                </div>
              </div>
            </div>
            <div className="w-full lg:w-1/4 flex flex-col gap-4">
              <Link href="/signin">
                <Button size="lg" className="w-full flex items-center justify-center gap-2 py-6">
                  Get Started Free
                  <Icon name="arrow_forward" className="text-xl" />
                </Button>
              </Link>
              <Link href="/demo">
                <Button variant="outline" size="lg" className="w-full flex items-center justify-center gap-2 py-6">
                  Try Live Demo
                  <Icon name="visibility" className="text-xl" />
                </Button>
              </Link>
              <p className="text-center text-slate-500 text-sm mt-2">
                No credit card required. <br/>Full access for 14 days.
              </p>
            </div>
          </div>
        </div>
      </header>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-3xl bg-blue-50/50 border border-blue-100 hover:border-primary/30 transition-all group">
              <div className="w-14 h-14 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Icon name="query_stats" className="text-primary text-3xl" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Idle Resource Detection</h3>
              <p className="text-slate-600 leading-relaxed">
                Identify unattached volumes, idle load balancers, and zombie instances across all providers instantly.
              </p>
            </div>
            <div className="p-8 rounded-3xl bg-blue-50/50 border border-blue-100 hover:border-primary/30 transition-all group">
              <div className="w-14 h-14 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Icon name="bolt" className="text-primary text-3xl" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Automated Savings</h3>
              <p className="text-slate-600 leading-relaxed">
                Schedule automated shutdowns for development environments and rightsizing of over-provisioned resources.
              </p>
            </div>
            <div className="p-8 rounded-3xl bg-blue-50/50 border border-blue-100 hover:border-primary/30 transition-all group">
              <div className="w-14 h-14 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Icon name="shield" className="text-primary text-3xl" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Security Risk Audits</h3>
              <p className="text-slate-600 leading-relaxed">
                Simultaneously identify cost waste and security vulnerabilities like open ports and unencrypted data buckets.
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer className="py-12 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-2 opacity-50 grayscale">
              <div className="bg-slate-900 rounded-lg p-1 flex items-center justify-center">
                <Icon name="insights" className="text-white text-lg" />
              </div>
              <span className="font-bold tracking-tight text-slate-900 uppercase">InfraLens</span>
            </div>
            <div className="flex gap-8 text-sm font-medium text-slate-500">
              <a className="hover:text-primary" href="#">Privacy</a>
              <a className="hover:text-primary" href="#">Terms</a>
              <a className="hover:text-primary" href="#">Security</a>
              <a className="hover:text-primary" href="#">Support</a>
            </div>
            <p className="text-sm text-slate-400">© 2024 InfraLens Inc. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
