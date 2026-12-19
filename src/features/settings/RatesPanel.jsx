import React, { useEffect, useState } from 'react';
import { RefreshCw } from 'lucide-react';

export default function RatesPanel({ ratesData, busy, onSave, onRefresh }) {
  const [autoSync, setAutoSync] = useState(true);
  const [overrides, setOverrides] = useState({});

  useEffect(() => {
    if (!ratesData) return;
    setAutoSync(ratesData.autoSync !== false);
    setOverrides(ratesData.overrides || {});
  }, [ratesData]);

  const marketRates = ratesData?.marketRates || {};
  const effectiveRates = ratesData?.rates || {};
  const currencies = Object.keys(effectiveRates).filter((c) => c !== 'USD');

  function handleOverrideChange(code, value) {
    setOverrides((prev) => {
      const next = { ...prev };
      if (value === '' || value === null) {
        delete next[code];
      } else {
        next[code] = value;
      }
      return next;
    });
  }

  function handleSubmit(e) {
    e.preventDefault();
    const cleaned = {};
    for (const [code, val] of Object.entries(overrides)) {
      const num = Number(val);
      if (Number.isFinite(num) && num > 0) {
        cleaned[code] = num;
      }
    }
    onSave({ autoSync, overrides: cleaned });
  }

  return (
    <div className="space-y-5">
      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Currency Exchange Rates (Base: 1 USD)
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Source: <strong>{ratesData?.source || 'Not loaded'}</strong>
              {ratesData?.updatedAt
                ? ` · Last updated ${new Date(ratesData.updatedAt).toLocaleString()}`
                : ''}
            </p>
          </div>
          <button
            type="button"
            disabled={busy}
            onClick={onRefresh}
            className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:opacity-60"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${busy ? 'animate-spin' : ''}`} />
            {busy ? 'Refreshing…' : 'Refresh Live Rates Now'}
          </button>
        </div>

        <label className="mt-4 flex items-center gap-2.5 text-xs font-medium text-slate-700">
          <input
            type="checkbox"
            checked={autoSync}
            onChange={(e) => setAutoSync(e.target.checked)}
            className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
          />
          Auto-sync live market rates from ECB / Frankfurter every 6 hours
        </label>
      </section>

      <form
        onSubmit={handleSubmit}
        className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
      >
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-4 py-3">Currency</th>
                <th className="px-4 py-3">Market Rate (1 USD)</th>
                <th className="px-4 py-3">Admin Override (Optional)</th>
                <th className="px-4 py-3">Effective Rate</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {currencies.map((code) => (
                <tr key={code} className="hover:bg-slate-50/70">
                  <td className="px-4 py-3 font-bold text-slate-900">{code}</td>
                  <td className="px-4 py-3 text-slate-600">
                    {marketRates[code] ?? '—'}
                  </td>
                  <td className="px-4 py-2">
                    <input
                      type="number"
                      step="any"
                      min="0.0001"
                      value={overrides[code] ?? ''}
                      onChange={(e) => handleOverrideChange(code, e.target.value)}
                      placeholder="Auto"
                      className="w-32 rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                    />
                  </td>
                  <td className="px-4 py-3 font-semibold text-blue-700">
                    {effectiveRates[code]}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex flex-wrap justify-end gap-2.5 border-t border-slate-100 px-5 py-4">
          <button
            type="button"
            disabled={busy}
            onClick={() => onSave({ autoSync, overrides: {} })}
            className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-60"
          >
            Clear Overrides
          </button>
          <button
            type="submit"
            disabled={busy}
            className="rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-blue-700 disabled:opacity-60"
          >
            {busy ? 'Saving…' : 'Save Rate Settings'}
          </button>
        </div>
      </form>
    </div>
  );
}
