"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (password !== confirmPassword) {
      setError("Hindi tugma ang password at confirm password.");
      return;
    }

    setLoading(true);
    try {
      // PALITAN ITO KUNG IBA ANG ENDPOINT NG NESTJS BACKEND MO (hal. /auth/register o /users)
      const res = await fetch("https://backend1-1.onrender.com/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || "Nabigo ang pag-register ng account.");
      }

      setSuccess("Matagumpay na nagawa ang PinoyPie access account! Ililipat ka sa login...");
      setTimeout(() => router.push("/login"), 1500);
    } catch (err: any) {
      setError(err.message || "May error sa pagkonekta sa server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#09090B] text-zinc-100 flex items-center justify-center p-4 sm:p-8 relative overflow-hidden">
      {/* Subtle Ambient Copper & Amber Glows */}
      <div className="pointer-events-none absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-amber-500/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 right-1/4 h-96 w-96 rounded-full bg-rose-600/15 blur-3xl" />

      <div className="relative z-10 w-full max-w-4xl grid grid-cols-1 md:grid-cols-12 rounded-3xl overflow-hidden border border-zinc-800/90 shadow-2xl bg-zinc-950/90 backdrop-blur-xl">
        {/* Left Branding Panel — Warm Copper, Amber & Crimson */}
        <div className="md:col-span-5 p-8 sm:p-10 flex flex-col justify-between bg-gradient-to-br from-amber-500 via-orange-600 to-rose-700 text-zinc-950 relative overflow-hidden">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#09090B_1px,transparent_1px)] [background-size:18px_18px] opacity-15" />

          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-950/90 text-amber-300 text-[11px] font-bold uppercase tracking-widest shadow-md">
              <span className="h-2 w-2 rounded-full bg-amber-400 animate-pulse" />
              PINOYPIE ACCESS VAULT
            </div>

            <h2 className="mt-7 text-3xl sm:text-4xl font-black tracking-tight leading-tight text-zinc-950">
              Secure Roles. <br />
              Unified Control.
            </h2>

            <p className="mt-4 text-sm font-medium text-zinc-900/90 leading-relaxed">
              Gumawa ng PinoyPie access account para pamahalaan ang user permissions, role assignments, at system security controls.
            </p>
          </div>

          <div className="relative z-10 mt-10 space-y-3">
            <div className="p-3.5 rounded-xl bg-zinc-950/15 border border-zinc-950/15 backdrop-blur-sm flex items-center gap-3 text-xs font-bold text-zinc-950">
              <span className="h-6 w-6 rounded-lg bg-zinc-950 text-amber-400 flex items-center justify-center font-mono text-[11px]">
                01
              </span>
              Role-Based Access Governance
            </div>
            <div className="p-3.5 rounded-xl bg-zinc-950/15 border border-zinc-950/15 backdrop-blur-sm flex items-center gap-3 text-xs font-bold text-zinc-950">
              <span className="h-6 w-6 rounded-lg bg-zinc-950 text-amber-400 flex items-center justify-center font-mono text-[11px]">
                02
              </span>
              Encrypted NestJS & MySQL Auth
            </div>
          </div>
        </div>

        {/* Right Registration Form Panel */}
        <div className="md:col-span-7 p-8 sm:p-10 bg-zinc-950 flex flex-col justify-center">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight bg-gradient-to-r from-amber-300 via-orange-400 to-rose-400 bg-clip-text text-transparent">
                Request Access Account
              </h1>
              <p className="text-xs sm:text-sm text-zinc-400 mt-1">
                Ilagay ang iyong credentials para mag-register sa PinoyPie
              </p>
            </div>
            <Link
              href="/"
              className="text-xs font-semibold text-zinc-400 hover:text-amber-400 transition"
            >
              ← Home
            </Link>
          </div>

          {error && (
            <div className="mb-4 p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-medium">
              {error}
            </div>
          )}

          {success && (
            <div className="mb-4 p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-medium">
              {success}
            </div>
          )}

          <form onSubmit={handleRegister} className="space-y-4 !bg-transparent !border-0 !shadow-none !p-0">
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-amber-400 mb-1.5">
                Username
              </label>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="hal. juan.delacruz"
                className="w-full px-4 py-3 text-sm"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-[11px] font-bold uppercase tracking-wider text-orange-400">
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-xs text-zinc-400 hover:text-amber-300 transition cursor-pointer"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
              <input
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full px-4 py-3 text-sm"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-rose-400 mb-1.5">
                Confirm Password
              </label>
              <input
                type={showPassword ? "text" : "password"}
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full px-4 py-3 text-sm"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 mt-2 text-sm tracking-wide"
            >
              {loading ? "Creating Account..." : "Register Access Account →"}
            </button>
          </form>

          <p className="mt-6 text-center text-xs text-zinc-400">
            Mayroon nang PinoyPie account?{" "}
            <Link
              href="/login"
              className="font-semibold text-amber-400 hover:text-amber-300 underline underline-offset-4"
            >
              Sign in dito
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}