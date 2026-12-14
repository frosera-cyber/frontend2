import Link from "next/link";

export default function HomePage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#09090B] text-zinc-100 flex flex-col justify-between selection:bg-amber-500/30 selection:text-amber-200">
      {/* Unique Diagonal Mesh & Warm Copper/Amber Glows */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#27272A_1px,transparent_1px)] [background-size:24px_24px] opacity-40" />
      <div className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 h-[28rem] w-[42rem] rounded-full bg-gradient-to-tr from-amber-600/20 via-orange-500/15 to-rose-600/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-10 h-80 w-80 rounded-full bg-amber-500/10 blur-3xl" />

      {/* Top Navigation Bar */}
      <header className="relative z-10 max-w-6xl w-full mx-auto px-6 py-5 flex items-center justify-between border-b border-zinc-800/80 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-amber-400 via-orange-500 to-rose-600 p-[1px] shadow-lg shadow-orange-500/20">
            <div className="h-full w-full rounded-[11px] bg-zinc-950 flex items-center justify-center font-black text-sm tracking-tighter text-amber-400">
              PP
            </div>
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-extrabold tracking-tight leading-none text-white">
              Pinoy<span className="text-amber-400">Pie</span>
            </span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-zinc-500 font-semibold mt-0.5">
              Access Vault
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="px-4 py-2 rounded-xl text-sm font-medium text-zinc-300 hover:text-amber-300 hover:bg-zinc-900 border border-transparent hover:border-zinc-800 transition"
          >
            Sign In
          </Link>
          <Link
            href="/register"
            className="px-4 py-2 rounded-xl text-sm font-bold text-zinc-950 bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-300 hover:to-orange-400 transition shadow-md shadow-orange-500/25"
          >
            Request Access
          </Link>
        </div>
      </header>

      {/* Center Hero Section */}
      <section className="relative z-10 max-w-5xl mx-auto px-6 text-center my-auto py-16">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest bg-amber-500/10 border border-amber-500/25 text-amber-300 mb-6">
          <span className="h-2 w-2 rounded-full bg-amber-400 animate-pulse" />
          PinoyPie • Identity & Access Governance
        </div>

        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.12] text-white">
          Precision Control for{" "}
          <span className="bg-gradient-to-r from-amber-300 via-orange-400 to-rose-400 bg-clip-text text-transparent">
            Roles & Permissions
          </span>
        </h1>

        <p className="mt-5 text-base sm:text-lg text-zinc-400 max-w-2xl mx-auto leading-relaxed">
          Sentralisadong Access Management platform ng PinoyPie. Pamahalaan ang user privileges, security clearance, at system roles nang may bilis at kumpletong kontrol.
        </p>

        {/* CTA Buttons */}
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/register"
            className="px-7 py-3.5 rounded-2xl font-bold text-zinc-950 bg-gradient-to-r from-amber-400 via-orange-500 to-rose-500 hover:opacity-95 hover:scale-[1.02] transition shadow-xl shadow-orange-600/25"
          >
            Create Access Account
          </Link>
          <Link
            href="/login"
            className="px-7 py-3.5 rounded-2xl font-semibold text-zinc-200 bg-zinc-900/90 border border-zinc-800 hover:border-amber-500/40 hover:text-amber-300 transition"
          >
            Enter Admin Console
          </Link>
        </div>

        {/* Feature Cards with Warm Copper Borders */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-5 text-left">
          <div className="group p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800/90 hover:border-amber-500/40 transition backdrop-blur-sm">
            <div className="inline-block px-2.5 py-1 rounded-lg bg-amber-500/10 text-amber-400 font-mono text-xs font-bold mb-3">
              01 // RBAC ENGINE
            </div>
            <h3 className="text-base font-bold text-white mb-1.5">Granular Role Control</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Mag-assign ng Super Admin, Supervisor, o Staff permissions nang walang kalituhan sa access levels.
            </p>
          </div>

          <div className="group p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800/90 hover:border-orange-500/40 transition backdrop-blur-sm">
            <div className="inline-block px-2.5 py-1 rounded-lg bg-orange-500/10 text-orange-400 font-mono text-xs font-bold mb-3">
              02 // IDENTITY HUB
            </div>
            <h3 className="text-base font-bold text-white mb-1.5">Centralized Directory</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              I-activate, i-verify, o i-revoke ang user accounts mula sa iisang secure database.
            </p>
          </div>

          <div className="group p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800/90 hover:border-rose-500/40 transition backdrop-blur-sm">
            <div className="inline-block px-2.5 py-1 rounded-lg bg-rose-500/10 text-rose-400 font-mono text-xs font-bold mb-3">
              03 // ZERO-TRUST API
            </div>
            <h3 className="text-base font-bold text-white mb-1.5">Protected Endpoints</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Bawat request ay dumadaan sa NestJS authentication guards at naka-sync sa MySQL.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 text-center py-6 text-xs text-zinc-500 border-t border-zinc-900">
        PinoyPie Access Management • Secured Infrastructure • {new Date().getFullYear()}
      </footer>
    </main>
  );
}