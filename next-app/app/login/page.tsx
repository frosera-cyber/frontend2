"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";
import { setToken } from "@/lib/auth";

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await api.post("/auth/login", { username, password });
      if (res?.error) {
        throw new Error(res.error);
      }

      const token = res?.access_token || res?.accessToken || res?.token;
      if (token) {
        setToken(token);
      }

      router.push("/dashboard");
    } catch (err: any) {
      setError(err.message || "Invalid username or password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#09090B] text-zinc-100 flex items-center justify-center p-4">
      {/* Subtle Ambient Copper & Amber Glows */}
      <div className="pointer-events-none absolute -top-32 -left-32 h-96 w-96 rounded-full bg-amber-500/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-rose-600/15 blur-3xl" />

      <div className="relative z-10 w-full max-w-md rounded-3xl border border-zinc-800/90 bg-zinc-950/90 backdrop-blur-2xl p-8 sm:p-10 shadow-[0_24px_70px_rgba(0,0,0,0.75)]">
        {/* PinoyPie Brand Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/25 text-amber-300 text-[11px] font-bold uppercase tracking-widest">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-400 animate-pulse" />
            PinoyPie Vault
          </div>
          <Link
            href="/"
            className="text-xs font-semibold text-zinc-400 hover:text-amber-400 transition"
          >
            ← Home
          </Link>
        </div>

        <div className="mb-6">
          <h1 className="text-3xl font-extrabold bg-gradient-to-r from-amber-300 via-orange-400 to-rose-400 bg-clip-text text-transparent">
            Access Console
          </h1>
          <p className="text-sm text-zinc-400 mt-1">
            Mag-sign in sa iyong PinoyPie Access Management account
          </p>
        </div>

        {error && (
          <div className="mb-5 p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4 !bg-transparent !border-0 !shadow-none !p-0">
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

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 px-4 mt-2 text-sm tracking-wide"
          >
            {loading ? "Signing in..." : "Sign In to Console →"}
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-zinc-400">
          Wala pang PinoyPie account?{" "}
          <Link
            href="/register"
            className="font-semibold text-amber-400 hover:text-amber-300 underline underline-offset-4"
          >
            Request access dito
          </Link>
        </p>
      </div>
    </main>
  );
}