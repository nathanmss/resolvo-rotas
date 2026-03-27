import { Link, useRoute } from "wouter";
import { Map, Plus, Route, LayoutDashboard } from "lucide-react";
import { cn } from "@/lib/utils";

export function Layout({ children }: { children: React.ReactNode }) {
  const [isHome] = useRoute("/");
  const [isCreate] = useRoute("/criar");

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      {/* Top Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200/60 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5 group outline-none">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-primary to-blue-400 flex items-center justify-center text-white shadow-md shadow-primary/20 group-hover:scale-105 transition-transform">
              <Map className="w-5 h-5" strokeWidth={2.5} />
            </div>
            <span className="text-xl font-display font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-700">
              Resolvo<span className="text-primary">-Rotas</span>
            </span>
          </Link>
          
          <nav className="hidden md:flex items-center gap-2">
            <Link 
              href="/" 
              className={cn(
                "px-4 py-2 rounded-lg text-sm font-medium transition-all hover:bg-slate-100",
                isHome ? "bg-slate-100 text-slate-900" : "text-slate-600"
              )}
            >
              Dashboard
            </Link>
            <Link 
              href="/criar"
              className={cn(
                "px-4 py-2 rounded-lg text-sm font-medium transition-all shadow-sm",
                isCreate 
                  ? "bg-primary text-white shadow-primary/25" 
                  : "bg-white border border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50 hover-elevate"
              )}
            >
              Nova Rota
            </Link>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-5xl mx-auto p-4 sm:p-6 lg:p-8 mb-20 md:mb-8">
        {children}
      </main>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 pb-safe z-50 shadow-[0_-4px_20px_-10px_rgba(0,0,0,0.1)]">
        <div className="flex items-center justify-around h-16 px-4">
          <Link href="/" className={cn("flex flex-col items-center justify-center w-full h-full gap-1", isHome ? "text-primary" : "text-slate-500")}>
            <LayoutDashboard className="w-5 h-5" />
            <span className="text-[10px] font-medium">Dashboard</span>
          </Link>
          
          <div className="relative -top-5">
            <Link href="/criar" className="flex items-center justify-center w-14 h-14 rounded-full bg-primary text-white shadow-lg shadow-primary/30 active-elevate-2 transition-transform active:scale-95">
              <Plus className="w-6 h-6" strokeWidth={2.5} />
            </Link>
          </div>

          <Link href="/" className={cn("flex flex-col items-center justify-center w-full h-full gap-1", !isHome && !isCreate ? "text-primary" : "text-slate-500")}>
            <Route className="w-5 h-5" />
            <span className="text-[10px] font-medium">Rotas</span>
          </Link>
        </div>
      </nav>
    </div>
  );
}
