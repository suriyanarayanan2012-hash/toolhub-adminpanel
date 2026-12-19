import React from 'react';
import { Wrench } from 'lucide-react';

export default function AdminLogin({ busy, error, onSubmit }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 p-4">
      <form
        className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-7 shadow-sm sm:p-8"
        onSubmit={onSubmit}
      >
        <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm">
          <Wrench className="h-5 w-5" />
        </div>
        <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
          DAILYTOOLS HUB / ADMIN
        </div>
        <h1 className="mt-1 text-2xl font-bold text-slate-900">Welcome back</h1>
        <p className="mt-1 text-sm text-slate-500">
          Sign in to manage the tool catalog, SEO, and content.
        </p>

        <div className="mt-5 space-y-4">
          <label className="block text-xs font-semibold text-slate-700">
            Email
            <input
              name="email"
              type="email"
              autoComplete="username"
              required
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
            />
          </label>
          <label className="block text-xs font-semibold text-slate-700">
            Password
            <input
              name="password"
              type="password"
              autoComplete="current-password"
              required
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
            />
          </label>
        </div>

        {error && (
          <p className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
            {error}
          </p>
        )}

        <button
          disabled={busy}
          className="mt-5 w-full rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {busy ? 'Signing in…' : 'Sign in securely'}
        </button>

        <p className="mt-4 text-center text-[11px] text-slate-400">
          Admin access must be configured in the backend environment.
        </p>
      </form>
    </div>
  );
}
