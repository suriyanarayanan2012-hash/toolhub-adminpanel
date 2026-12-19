import React from 'react';

export default function AnalyticsPanel({ rows }) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-50 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            <tr>
              <th className="px-4 py-3">Tool</th>
              <th className="px-4 py-3">Event</th>
              <th className="px-4 py-3">Count (30 days)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.map((row) => {
              const toolSlug = row?._id?.toolSlug ?? '—';
              const event = row?._id?.event ?? '—';
              return (
                <tr key={`${toolSlug}:${event}`} className="hover:bg-slate-50/70">
                  <td className="px-4 py-3 font-semibold text-slate-900">{toolSlug}</td>
                  <td className="px-4 py-3 text-slate-600">{event}</td>
                  <td className="px-4 py-3 font-medium text-slate-800">{row.count}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {!rows.length && (
        <p className="p-8 text-center text-xs text-slate-400">
          Analytics will appear after tools record events.
        </p>
      )}
    </div>
  );
}
