import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Input } from "@/components/ui/Input";

export default function SignInPage() {
  return (
    <div className="flex min-h-full h-screen">
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden dashboard-preview-gradient items-center justify-center p-12">
        <div className="absolute inset-0 z-0 opacity-20">
          <div className="absolute top-20 left-20 w-64 h-64 bg-primary rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-400 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full p-20 opacity-40">
            <div className="w-full h-full border border-white/20 rounded-2xl bg-white/5 backdrop-blur-md"></div>
          </div>
        </div>
        <div className="relative z-10 max-w-xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-white text-xs font-semibold mb-6">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
            Trusted by 500+ Cloud Teams
          </div>
          <h1 className="text-5xl font-extrabold text-white leading-[1.1] mb-6">
            Stop wasting your <br/><span className="text-blue-400">cloud budget</span> today.
          </h1>
          <p className="text-xl text-blue-100/80 mb-10 leading-relaxed max-w-lg">
            InfraLens automatically detects idle resources and misconfigured instances across AWS, GCP, and Azure. Save up to 30% on your monthly bill.
          </p>
          <div className="grid grid-cols-2 gap-6">
            <div className="p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
              <p className="text-white font-bold text-2xl mb-1">$4.2k</p>
              <p className="text-blue-200 text-xs uppercase tracking-wider font-medium">Avg. Monthly Waste</p>
            </div>
            <div className="p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
              <p className="text-green-400 font-bold text-2xl mb-1">15 min</p>
              <p className="text-blue-200 text-xs uppercase tracking-wider font-medium">Setup Time</p>
            </div>
          </div>
        </div>
      </div>
      <div className="flex-1 flex flex-col justify-center items-center p-6 sm:p-12 bg-white lg:bg-slate-50">
        <div className="w-full max-w-md">
          <div className="bg-white p-8 sm:p-10 rounded-2xl lg:shadow-xl lg:shadow-slate-200/50 border border-slate-100">
            <div className="flex items-center gap-3 mb-8">
              <div className="bg-primary rounded-lg p-1.5 flex items-center justify-center">
                <Icon name="insights" className="text-white text-2xl" />
              </div>
              <h2 className="text-2xl font-bold tracking-tight text-slate-900">InfraLens</h2>
            </div>
            <div className="mb-8">
              <h3 className="text-xl font-bold text-slate-900">Sign in to your account</h3>
              <p className="text-slate-500 text-sm mt-1">Welcome back! Please enter your details.</p>
            </div>
            <div className="grid grid-cols-2 gap-4 mb-8">
              <Button variant="outline" className="flex items-center justify-center gap-2">
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"></path>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"></path>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"></path>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"></path>
                </svg>
                Google
              </Button>
              <Button variant="outline" className="flex items-center justify-center gap-2">
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.43.372.823 1.102.823 2.222 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" fill="currentColor"></path>
                </svg>
                GitHub
              </Button>
            </div>
            <div className="relative mb-8">
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-100"></div></div>
              <div className="relative flex justify-center text-xs uppercase"><span className="bg-white px-2 text-slate-400 font-medium">Or continue with email</span></div>
            </div>
            <form className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5" htmlFor="email">Email address</label>
                <Input id="email" name="email" placeholder="name@company.com" required type="email" />
              </div>
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-sm font-semibold text-slate-700" htmlFor="password">Password</label>
                  <a className="text-sm font-bold text-primary hover:text-blue-700 transition-colors" href="#">Forgot password?</a>
                </div>
                <Input id="password" name="password" placeholder="••••••••" required type="password" />
              </div>
              <Button className="w-full py-3" type="submit">
                Sign In
              </Button>
            </form>
            <div className="mt-8 pt-6 border-t border-slate-100 text-center">
              <p className="text-sm text-slate-600">
                Don&apos;t have an account?
                <a className="font-bold text-primary hover:underline ml-1" href="#">Create an Account</a>
              </p>
            </div>
          </div>
          <div className="mt-8 flex justify-center gap-6 text-xs text-slate-400 font-medium">
            <a className="hover:text-slate-600 transition-colors" href="#">Privacy Policy</a>
            <a className="hover:text-slate-600 transition-colors" href="#">Terms of Service</a>
            <a className="hover:text-slate-600 transition-colors" href="#">Contact Support</a>
          </div>
        </div>
      </div>
    </div>
  );
}
