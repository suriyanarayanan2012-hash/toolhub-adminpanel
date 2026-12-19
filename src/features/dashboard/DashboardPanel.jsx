import React from 'react';

export default function DashboardPanel({ summary, onSelect }) {
  const counts = summary?.counts || {};
  const integrations = summary?.integrations || {};
  const topTools = summary?.topTools || [];
  const recentTools = summary?.recentTools || [];

  return (
    <div className="space-y-6">
      <section className="rounded-xl border border-slate-200 border-l-4 border-l-blue-600 bg-white p-5 shadow-sm">
        <h2 className="text-sm font-bold text-slate-900">Workspace Overview</h2>
        <p className="mt-1 text-xs leading-relaxed text-slate-500">
          Manage your tools, categories, SEO, website settings, blog guides, and AdSense placements.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <span
            className={`inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-semibold ${
              integrations.ga4MeasurementId
                ? 'bg-emerald-50 text-emerald-700'
                : 'bg-slate-100 text-slate-600'
            }`}
          >
            GA4: {integrations.ga4MeasurementId || 'Not connected'}
          </span>
          <span
            className={`inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-semibold ${
              integrations.adsEnabled
                ? 'bg-emerald-50 text-emerald-700'
                : 'bg-slate-100 text-slate-600'
            }`}
          >
            AdSense: {integrations.adsEnabled ? 'Enabled' : 'Disabled'}
          </span>
          <span
            className={`inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-semibold ${
              integrations.maintenanceMode
                ? 'bg-amber-50 text-amber-700'
                : 'bg-emerald-50 text-emerald-700'
            }`}
          >
            Site: {integrations.maintenanceMode ? 'Maintenance Mode' : 'Live'}
          </span>
        </div>
      </section>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <button
          onClick={() => onSelect('tools')}
          className="flex flex-col gap-1.5 rounded-xl border border-slate-200 bg-white p-4 text-left shadow-sm transition hover:border-blue-300 hover:shadow"
        >
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
            PUBLISHED / TOTAL TOOLS
          </span>
          <strong className="text-2xl font-bold text-slate-900">
            {counts.publishedTools ?? 0} / {counts.totalTools ?? 0}
          </strong>
          <span className="text-xs text-slate-500">
            {counts.featuredTools ?? 0} featured on homepage
          </span>
        </button>

        <button
          onClick={() => onSelect('articles')}
          className="flex flex-col gap-1.5 rounded-xl border border-slate-200 bg-white p-4 text-left shadow-sm transition hover:border-blue-300 hover:shadow"
        >
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
            PUBLISHED ARTICLES
          </span>
          <strong className="text-2xl font-bold text-slate-900">
            {counts.publishedArticles ?? 0} / {counts.totalArticles ?? 0}
          </strong>
          <span className="text-xs text-slate-500">Blog &amp; SEO guides</span>
        </button>

        <button
          onClick={() => onSelect('analytics')}
          className="flex flex-col gap-1.5 rounded-xl border border-slate-200 bg-white p-4 text-left shadow-sm transition hover:border-blue-300 hover:shadow"
        >
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
            30-DAY TOOL EVENTS
          </span>
          <strong className="text-2xl font-bold text-slate-900">
            {counts.totalEvents30d ?? 0}
          </strong>
          <span className="text-xs text-slate-500">Aggregate views &amp; uses</span>
        </button>

        <button
          onClick={() => onSelect('feedback')}
          className="flex flex-col gap-1.5 rounded-xl border border-slate-200 bg-white p-4 text-left shadow-sm transition hover:border-blue-300 hover:shadow"
        >
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
            NEW FEEDBACK
          </span>
          <strong className="text-2xl font-bold text-slate-900">
            {counts.newFeedback ?? 0}
          </strong>
          <span className="text-xs text-slate-500">Messages waiting review</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-100 px-4 py-3">
            <h3 className="text-sm font-bold text-slate-800">Most-used tools (30 days)</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-4 py-2.5">Tool slug</th>
                  <th className="px-4 py-2.5">Events</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {topTools.map((t) => (
                  <tr key={t._id} className="hover:bg-slate-50/60">
                    <td className="px-4 py-3 font-semibold text-slate-800">{t._id}</td>
                    <td className="px-4 py-3 text-slate-600">{t.count}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {!topTools.length && (
            <p className="p-6 text-center text-xs text-slate-400">
              No 30-day tool events yet. Connect GA4 for full traffic data.
            </p>
          )}
        </div>

        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-100 px-4 py-3">
            <h3 className="text-sm font-bold text-slate-800">Recently added tools</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-4 py-2.5">Tool</th>
                  <th className="px-4 py-2.5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {recentTools.map((t) => (
                  <tr key={t._id} className="hover:bg-slate-50/60">
                    <td className="px-4 py-3">
                      <div className="font-semibold text-slate-800">{t.name}</div>
                      <div className="text-[11px] text-slate-400">/{t.slug}</div>
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                          t.isActive
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {t.isActive ? 'Published' : 'Draft'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {!recentTools.length && (
            <p className="p-6 text-center text-xs text-slate-400">
              No tools in MongoDB yet. Run npm run seed.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
