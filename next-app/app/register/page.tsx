"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";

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
      const res = await api.post("/auth/register", { username, password });
      if (res?.error) {
        throw new Error(res.error);
      }

      setSuccess("Matagumpay na nagawa ang ACESSHUB access account! Ililipat ka sa login...");
      setTimeout(() => router.push("/login"), 1500);
    } catch (err: any) {
      setError(err.message || "Nabigo ang pag-register ng account.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#060913] text-slate-100 flex items-center justify-center p-4 sm:p-8 relative overflow-hidden">
      {/* Subtle Ambient Emerald & Cyan Glows */}
      <div className="pointer-events-none absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-emerald-500/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 right-1/4 h-96 w-96 rounded-full bg-cyan-500/15 blur-3xl" />

      <div className="relative z-10 w-full max-w-4xl grid grid-cols-1 md:grid-cols-12 rounded-3xl overflow-hidden border border-slate-800/90 shadow-2xl bg-slate-900/90 backdrop-blur-xl">
        {/* Left Branding Panel — Cyber Emerald, Teal & Cyan */}
        <div className="md:col-span-5 p-8 sm:p-10 flex flex-col justify-between bg-gradient-to-br from-emerald-400 via-teal-500 to-cyan-600 text-slate-950 relative overflow-hidden">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#060913_1px,transparent_1px)] [background-size:18px_18px] opacity-15" />

          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-950/90 text-emerald-300 text-[11px] font-bold uppercase tracking-widest shadow-md">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              ACESSHUB ACCESS VAULT
            </div>

            <h2 className="mt-7 text-3xl sm:text-4xl font-black tracking-tight leading-tight text-slate-950">
              Secure Roles. <br />
              Unified Control.
            </h2>

            <p className="mt-4 text-sm font-medium text-slate-900/90 leading-relaxed">
              Gumawa ng ACESSHUB access account para pamahalaan ang user permissions, role assignments, at system security controls.
            </p>
          </div>

          <div className="relative z-10 mt-10 space-y-3">
            <div className="p-3.5 rounded-xl bg-slate-950/15 border border-slate-950/15 backdrop-blur-sm flex items-center gap-3 text-xs font-bold text-slate-950">
              <span className="h-6 w-6 rounded-lg bg-slate-950 text-emerald-400 flex items-center justify-center font-mono text-[11px]">
                01
              </span>
              Role-Based Access Governance
            </div>
            <div className="p-3.5 rounded-xl bg-slate-950/15 border border-slate-950/15 backdrop-blur-sm flex items-center gap-3 text-xs font-bold text-slate-950">
              <span className="h-6 w-6 rounded-lg bg-slate-950 text-emerald-400 flex items-center justify-center font-mono text-[11px]">
                02
              </span>
              Encrypted NestJS & MySQL Auth
            </div>
          </div>
        </div>

        {/* Right Registration Form Panel */}
        <div className="md:col-span-7 p-8 sm:p-10 bg-slate-950 flex flex-col justify-center">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight bg-gradient-to-r from-emerald-300 via-teal-300 to-cyan-400 bg-clip-text text-transparent">
                Request Access Account
              </h1>
              <p className="text-xs sm:text-sm text-slate-400 mt-1">
                Ilagay ang iyong credentials para mag-register sa <span className="text-slate-200 font-semibold">ACESSHUB</span>
              </p>
            </div>
            <Link
              href="/"
              className="text-xs font-semibold text-slate-400 hover:text-emerald-400 transition"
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
            <div className="mb-4 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-medium">
              {success}
            </div>
          )}

          <form onSubmit={handleRegister} className="space-y-4 !bg-transparent !border-0 !shadow-none !p-0">
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-emerald-400 mb-1.5">
                Username
              </label>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="hal. juan.delacruz"
                className="w-full px-4 py-3 text-sm !rounded-xl !bg-slate-900/90 !border !border-slate-800 !text-white placeholder:!text-slate-600 focus:!outline-none focus:!border-emerald-400 transition"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-[11px] font-bold uppercase tracking-wider text-teal-400">
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="!bg-transparent !border-0 !p-0 !shadow-none text-xs text-slate-400 hover:text-emerald-300 transition cursor-pointer"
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
                className="w-full px-4 py-3 text-sm !rounded-xl !bg-slate-900/90 !border !border-slate-800 !text-white placeholder:!text-slate-600 focus:!outline-none focus:!border-emerald-400 transition"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-cyan-400 mb-1.5">
                Confirm Password
              </label>
              <input
                type={showPassword ? "text" : "password"}
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full px-4 py-3 text-sm !rounded-xl !bg-slate-900/90 !border !border-slate-800 !text-white placeholder:!text-slate-600 focus:!outline-none focus:!border-emerald-400 transition"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 mt-2 text-sm font-bold tracking-wide !rounded-xl !bg-gradient-to-r !from-emerald-500 !to-teal-500 hover:!from-emerald-400 hover:!to-teal-400 !text-slate-950 !border-0 shadow-lg shadow-emerald-500/20 transition cursor-pointer disabled:opacity-50"
            >
              {loading ? "Creating Account..." : "Register ACESSHUB Account →"}
            </button>
          </form>

          <p className="mt-6 text-center text-xs text-slate-400">
            Mayroon nang ACESSHUB account?{" "}
            <Link
              href="/login"
              className="font-semibold text-emerald-400 hover:text-emerald-300 underline underline-offset-4"
            >
              Sign in dito
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}