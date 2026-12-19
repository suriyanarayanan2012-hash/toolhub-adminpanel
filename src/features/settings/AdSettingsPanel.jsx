import React from 'react';

export default function AdSettingsPanel({ settings, setSettings, busy, onSave }) {
  const set = (key, value) => setSettings((current) => ({ ...current, [key]: value }));
  const setPlacement = (key, value) =>
    setSettings((current) => ({
      ...current,
      placements: { ...current.placements, [key]: value },
    }));

  return (
    <form
      className="grid grid-cols-1 gap-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:grid-cols-2"
      onSubmit={(event) => {
        event.preventDefault();
        onSave();
      }}
    >
      <div className="sm:col-span-2">
        <h2 className="text-base font-bold text-slate-900">Advertisement placements</h2>
        <p className="mt-1 text-xs text-slate-500">
          Configure AdSense publisher and slot identifiers after approval. Placements stay
          non-intrusive and never interfere with tool controls.
        </p>
      </div>

      <label className="flex items-center gap-2.5 text-xs font-medium text-slate-700 sm:col-span-2">
        <input
          type="checkbox"
          checked={settings.enabled}
          onChange={(event) => set('enabled', event.target.checked)}
          className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
        />
        Enable configured ad placements
      </label>

      <label className="block text-xs font-semibold text-slate-700 sm:col-span-2">
        Publisher ID
        <input
          value={settings.publisherId || ''}
          pattern="(ca-)?pub-[0-9]+"
          onChange={(event) => set('publisherId', event.target.value)}
          placeholder="ca-pub-0000000000000000"
          className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
        />
      </label>

      {[
        ['banner', 'Banner'],
        ['result', 'Below tool result'],
        ['inArticle', 'In article'],
        ['sidebar', 'Sidebar'],
        ['footer', 'Footer'],
      ].map(([key, label]) => (
        <label key={key} className="block text-xs font-semibold text-slate-700">
          {label} placement ID
          <input
            maxLength={100}
            value={settings.placements?.[key] || ''}
            onChange={(event) => setPlacement(key, event.target.value)}
            placeholder="e.g. 1234567890"
            className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
          />
        </label>
      ))}

      <div className="flex justify-end pt-2 sm:col-span-2">
        <button
          disabled={busy}
          className="rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-blue-700 disabled:opacity-60"
        >
          {busy ? 'Saving…' : 'Save settings'}
        </button>
      </div>
    </form>
  );
}
