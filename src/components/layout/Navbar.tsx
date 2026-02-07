import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import Link from "next/link";

export function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <div className="bg-primary rounded-lg p-1.5 flex items-center justify-center">
            <Icon name="insights" className="text-white text-2xl" />
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-900">InfraLens</span>
        </Link>
        <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-600">
          <a className="hover:text-primary transition-colors" href="#features">Features</a>
          <a className="hover:text-primary transition-colors" href="#calculator">Savings Calculator</a>
          <a className="hover:text-primary transition-colors" href="#">Pricing</a>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/signin" className="text-sm font-bold text-slate-700 hover:text-primary">
            Sign In
          </Link>
          <Link href="/signin">
            <Button size="md">Get Started</Button>
          </Link>
        </div>
      </div>
    </nav>
  );
}
