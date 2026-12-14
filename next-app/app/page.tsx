import Link from "next/link";

export default function HomePage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-950 text-white flex flex-col justify-between">
      {/* Subtle Security Grid & Ambient Glows */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,#000_70%,transparent_100%)] opacity-25" />
      <div className="pointer-events-none absolute -top-24 left-1/3 h-96 w-96 rounded-full bg-emerald-500/20 blur-3xl" />
      <div className="pointer-events-none absolute bottom-10 right-1/4 h-96 w-96 rounded-full bg-cyan-500/15 blur-3xl" />

      {/* Top Navigation Bar */}
      <header className="relative z-10 max-w-6xl w-full mx-auto px-6 py-6 flex items-center justify-between border-b border-white/10">
        <div className="flex items-center gap-2.5">
          <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center text-slate-950 font-black shadow-lg shadow-emerald-500/25">
            PP
          </div>
          <span className="text-xl font-extrabold tracking-tight text-white">
            Pinoy<span className="text-emerald-400">Pie</span>
          </span>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="px-4 py-2 rounded-xl text-sm font-medium text-slate-300 hover:text-white hover:bg-white/10 transition"
          >
            Sign In
          </Link>
          <Link
            href="/register"
            className="px-4 py-2 rounded-xl text-sm font-semibold text-slate-950 bg-emerald-400 hover:bg-emerald-300 transition shadow-md shadow-emerald-500/20"
          >
            Get Started
          </Link>
        </div>
      </header>

      {/* Center Hero Section */}
      <section className="relative z-10 max-w-5xl mx-auto px-6 text-center my-auto py-16">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 mb-6">
          <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
          PinoyPie • Access Management Portal
        </div>

        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-tight">
          Control User Roles &{" "}
          <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">
            Access Permissions
          </span>
        </h1>

        <p className="mt-5 text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
          Centralized platform ng PinoyPie para sa pamamahala ng user accounts, role assignments, at system security controls sa isang malinis at mabilis na dashboard.
        </p>

        {/* CTA Buttons */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/register"
            className="px-7 py-3.5 rounded-2xl font-bold text-slate-950 bg-gradient-to-r from-emerald-400 to-cyan-400 hover:opacity-95 hover:scale-[1.02] transition shadow-xl shadow-emerald-500/25"
          >
            Create Access Account
          </Link>
          <Link
            href="/login"
            className="px-7 py-3.5 rounded-2xl font-semibold text-white bg-white/5 border border-white/15 hover:bg-white/10 transition"
          >
            Open Admin Portal
          </Link>
        </div>

        {/* Feature Highlights */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
          <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-sm">
            <div className="text-emerald-400 font-bold text-sm mb-1">01 • Role-Based Access</div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Magtalaga ng Admin, Manager, o Staff roles nang may malinaw na access boundaries.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-sm">
            <div className="text-cyan-400 font-bold text-sm mb-1">02 • User Directory</div>
            <p className="text-xs text-slate-400 leading-relaxed">
              I-manage ang active at suspended accounts mula sa isang centralized database.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-sm">
            <div className="text-teal-300 font-bold text-sm mb-1">03 • Secure Authentication</div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Protektadong login flow na direktang nakakonekta sa NestJS API at MySQL.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 text-center py-6 text-xs text-slate-400 border-t border-white/10">
        PinoyPie • Identity & Access Management • {new Date().getFullYear()}
      </footer>
    </main>
  );
}