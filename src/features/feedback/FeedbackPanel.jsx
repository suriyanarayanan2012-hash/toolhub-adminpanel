import React from 'react';

export default function FeedbackPanel({ rows, onStatusChange }) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-50 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            <tr>
              <th className="px-4 py-3">Received</th>
              <th className="px-4 py-3">Tool</th>
              <th className="px-4 py-3">From</th>
              <th className="px-4 py-3">Feedback</th>
              <th className="px-4 py-3">Rating</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.map((row) => (
              <tr key={row._id} className="hover:bg-slate-50/70">
                <td className="whitespace-nowrap px-4 py-3 text-slate-600">
                  {new Date(row.createdAt).toLocaleDateString()}
                </td>
                <td className="px-4 py-3 font-semibold text-slate-800">
                  {row.toolSlug || 'General'}
                </td>
                <td className="px-4 py-3 text-slate-600">{row.email || '—'}</td>
                <td className="max-w-md px-4 py-3 text-slate-700">{row.message}</td>
                <td className="px-4 py-3 text-slate-600">{row.rating || '—'}</td>
                <td className="px-4 py-3">
                  <select
                    value={row.status}
                    onChange={(event) => onStatusChange(row, event.target.value)}
                    className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                  >
                    <option>new</option>
                    <option>reviewed</option>
                    <option>resolved</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {!rows.length && (
        <p className="p-8 text-center text-xs text-slate-400">No feedback received.</p>
      )}
    </div>
  );
}
