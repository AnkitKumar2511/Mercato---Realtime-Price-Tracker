import { createClient } from "@/utils/supabase/server";
import { getProducts } from "./actions";
import AddProductForm from "@/components/AddProductForm";
import ProductCard from "@/components/ProductCard";
import { TrendingDown, Shield, Eye, Activity, Mail } from "lucide-react";
import AuthButton from "@/components/AuthButton";

const Logo = () => (
  <div className="flex items-center gap-3">
    <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-linear-to-tr from-teal-500 to-emerald-400 shadow-lg shadow-teal-500/20">
      <svg
        className="w-5 h-5 text-slate-950 stroke-[2.5]"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
        />
      </svg>
      <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-emerald-500 animate-ping border-2 border-slate-950" />
      <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-emerald-400 border-2 border-slate-950" />
    </div>
    <span className="text-xl font-bold tracking-tight font-display bg-clip-text text-transparent bg-linear-to-r from-teal-400 via-emerald-400 to-teal-300">
      Mer<span className="text-white">cato</span>
    </span>
  </div>
);

export default async function Home() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const products = user ? await getProducts() : [];

  const FEATURES = [
    {
      icon: Eye,
      title: "Active Surveillance",
      description:
        "Mercato constantly monitors target product pages, bypassing anti-bot systems effortlessly.",
    },
    {
      icon: Activity,
      title: "Price Telemetry",
      description:
        "Tracks and records precise price fluctuations, displaying interactive history charts.",
    },
    {
      icon: Mail,
      title: "Instant Alerts",
      description:
        "Dispatches high-priority email notifications the exact moment a price drops below your target.",
    },
  ];

  return (
    <main className="relative min-h-screen bg-black text-slate-100 overflow-hidden font-sans">
      {/* Decorative Top Aura */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[600px] bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-teal-500/10 via-transparent to-transparent blur-3xl pointer-events-none" />

      {/* Header */}
      <header className="bg-slate-900/60 backdrop-blur-md border-b border-slate-800/80 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <Logo />
          <AuthButton user={user} />
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-24 px-6 relative z-10">
        <div className="max-w-7xl mx-auto text-center">
          {/* Replaced Tutorial Badge with Sentinel Status Badge */}
          <div className="inline-flex items-center gap-2 bg-teal-500/10 border border-teal-500/20 text-teal-400 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider mb-8 shadow-inner shadow-teal-500/5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Realtime market prices, built for faster decisions
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 bg-clip-text text-transparent bg-linear-to-b from-white to-slate-400 font-display">
            Realtime Price Monitoring  <br />
            <span className="bg-clip-text text-transparent bg-linear-to-r from-teal-400 via-emerald-400 to-teal-300">
              Made Smarter.
            </span>
          </h1>

          <p className="text-lg md:text-xl text-slate-400 mb-12 max-w-2xl mx-auto leading-relaxed font-sans">
            Mercato follows your products so you don’t have to. Track prices on major shopping sites and get instant drop alerts.
          </p>

          <div className="max-w-3xl mx-auto mb-16">
            <AddProductForm user={user} />
          </div>

          {/* Features Grid */}
          {products.length === 0 && (
            <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto mt-20">
              {FEATURES.map(({ icon: Icon, title, description }) => (
                <div
                  key={title}
                  className="bg-slate-900/40 backdrop-blur-md p-8 rounded-2xl border border-slate-800 hover:border-slate-700/80 hover:shadow-2xl hover:shadow-teal-500/5 transition-all duration-300 group"
                >
                  <div className="w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center mb-6 mx-auto group-hover:bg-teal-500/10 group-hover:text-teal-400 transition-colors">
                    <Icon className="w-6 h-6 text-slate-400 group-hover:text-teal-400" />
                  </div>
                  <h3 className="font-bold text-lg text-slate-100 mb-3 font-display">
                    {title}
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    {description}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Products Grid */}
      {user && products.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 pb-24 relative z-10">
          <div className="flex items-center justify-between mb-8 border-b border-slate-800/80 pb-4">
            <h2 className="text-2xl font-bold text-slate-100 tracking-tight font-display flex items-center gap-2">
              <Activity className="w-5 h-5 text-teal-400" />
              Active Subscriptions
            </h2>
            <span className="bg-slate-950 px-3 py-1 rounded-full text-xs font-semibold text-teal-400 border border-teal-500/20">
              {products.length} {products.length === 1 ? "Product" : "Products"}
            </span>
          </div>

          <div className="grid gap-6 md:grid-cols-2 items-start">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}

      {/* Empty State */}
      {user && products.length === 0 && (
        <section className="max-w-2xl mx-auto px-6 pb-24 text-center relative z-10">
          <div className="bg-slate-900/40 backdrop-blur-md rounded-2xl border border-slate-850 p-16">
            <div className="w-16 h-16 bg-slate-800 rounded-2xl flex items-center justify-center mb-6 mx-auto">
              <TrendingDown className="w-8 h-8 text-teal-500" />
            </div>
            <h3 className="text-xl font-bold text-slate-100 mb-3 font-display">
              No Products Tracked Yet
            </h3>
            <p className="text-slate-400 max-w-sm mx-auto mb-6 text-sm">
              Paste an e-commerce product link in the field above to launch your first price watcher.
            </p>
          </div>
        </section>
      )}
    </main>
  );
}
