import React, { useEffect, useState } from 'react';

const EMPTY_SEO = {
  defaultTitle: 'DailyTools Hub — Free online tools for everyday tasks',
  defaultDescription:
    'Fast, free tools for calculations, conversions, images, text and more. Private browser-based utilities with no signup required.',
  ogImage: '',
  robotsAllowIndexing: true,
  sitemapEnabled: true,
  structuredDataEnabled: true,
};

const inputCls =
  'mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20';

export default function SeoPanel({
  seoSettings,
  setSeoSettings,
  tools = [],
  busy,
  onSaveSeo,
  onSaveToolSeo,
}) {
  const s = { ...EMPTY_SEO, ...(seoSettings || {}) };
  const [selectedToolId, setSelectedToolId] = useState('');
  const [toolForm, setToolForm] = useState({
    seoTitle: '',
    seoDescription: '',
    ogImage: '',
    noIndex: false,
  });

  useEffect(() => {
    if (!tools.length) return;
    const current = tools.find((t) => t._id === selectedToolId) || tools[0];
    if (current && current._id !== selectedToolId) {
      setSelectedToolId(current._id);
    }
    if (current) {
      setToolForm({
        seoTitle: current.seo?.title || '',
        seoDescription: current.seo?.description || '',
        ogImage: current.seo?.ogImage || '',
        noIndex: Boolean(current.seo?.noIndex),
      });
    }
  }, [tools, selectedToolId]);

  function handleSelectTool(id) {
    setSelectedToolId(id);
    const t = tools.find((item) => item._id === id);
    if (t) {
      setToolForm({
        seoTitle: t.seo?.title || '',
        seoDescription: t.seo?.description || '',
        ogImage: t.seo?.ogImage || '',
        noIndex: Boolean(t.seo?.noIndex),
      });
    }
  }

  function handleGlobalSubmit(e) {
    e.preventDefault();
    onSaveSeo(s);
  }

  function handleToolSubmit(e) {
    e.preventDefault();
    if (!selectedToolId) return;
    onSaveToolSeo(selectedToolId, {
      seo: {
        title: toolForm.seoTitle,
        description: toolForm.seoDescription,
        ogImage: toolForm.ogImage,
        noIndex: toolForm.noIndex,
      },
    });
  }

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="text-base font-bold text-slate-900">Global SEO &amp; Indexing</h2>

        {!s.robotsAllowIndexing && (
          <div className="mt-3 rounded-lg border border-amber-300 bg-amber-50 px-3.5 py-2.5 text-xs text-amber-900">
            <strong>Warning:</strong> Search engine indexing is currently disabled (`noindex`).
            Turn on &ldquo;Allow search engines to index site&rdquo; before launching so Google
            can crawl your pages.
          </div>
        )}

        <form className="mt-4 space-y-4" onSubmit={handleGlobalSubmit}>
          <div className="grid grid-cols-1 gap-4">
            <label className="block text-xs font-semibold text-slate-700">
              Default meta title
              <input
                value={s.defaultTitle}
                onChange={(e) =>
                  setSeoSettings((prev) => ({ ...prev, defaultTitle: e.target.value }))
                }
                maxLength={120}
                className={inputCls}
              />
            </label>
            <label className="block text-xs font-semibold text-slate-700">
              Default meta description
              <textarea
                rows={3}
                value={s.defaultDescription}
                onChange={(e) =>
                  setSeoSettings((prev) => ({
                    ...prev,
                    defaultDescription: e.target.value,
                  }))
                }
                maxLength={320}
                className={inputCls}
              />
            </label>
            <label className="block text-xs font-semibold text-slate-700">
              Default Open Graph image URL
              <input
                value={s.ogImage}
                onChange={(e) =>
                  setSeoSettings((prev) => ({ ...prev, ogImage: e.target.value }))
                }
                placeholder="https://dailytoolshub.com/og-cover.png"
                className={inputCls}
              />
            </label>

            <label className="flex items-center gap-2.5 text-xs font-medium text-slate-700">
              <input
                type="checkbox"
                checked={Boolean(s.robotsAllowIndexing)}
                onChange={(e) =>
                  setSeoSettings((prev) => ({
                    ...prev,
                    robotsAllowIndexing: e.target.checked,
                  }))
                }
                className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
              />
              Allow search engines to index site (index, follow)
            </label>

            <label className="flex items-center gap-2.5 text-xs font-medium text-slate-700">
              <input
                type="checkbox"
                checked={Boolean(s.sitemapEnabled)}
                onChange={(e) =>
                  setSeoSettings((prev) => ({ ...prev, sitemapEnabled: e.target.checked }))
                }
                className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
              />
              Enable XML Sitemap (/sitemap.xml)
            </label>

            <label className="flex items-center gap-2.5 text-xs font-medium text-slate-700">
              <input
                type="checkbox"
                checked={Boolean(s.structuredDataEnabled)}
                onChange={(e) =>
                  setSeoSettings((prev) => ({
                    ...prev,
                    structuredDataEnabled: e.target.checked,
                  }))
                }
                className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
              />
              Include JSON-LD structured data on tool &amp; guide pages
            </label>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={busy}
              className="rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-blue-700 disabled:opacity-60"
            >
              {busy ? 'Saving...' : 'Save Global SEO'}
            </button>
          </div>
        </form>
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="text-base font-bold text-slate-900">Per-Tool SEO Editor</h2>

        <form className="mt-4 space-y-4" onSubmit={handleToolSubmit}>
          <label className="block text-xs font-semibold text-slate-700">
            Select tool
            <select
              value={selectedToolId}
              onChange={(e) => handleSelectTool(e.target.value)}
              disabled={!tools.length}
              className={inputCls}
            >
              {tools.map((t) => (
                <option key={t._id} value={t._id}>
                  {t.name} (/tools/{t.slug})
                </option>
              ))}
            </select>
          </label>
          <label className="block text-xs font-semibold text-slate-700">
            Tool SEO title
            <input
              value={toolForm.seoTitle}
              onChange={(e) => setToolForm((p) => ({ ...p, seoTitle: e.target.value }))}
              placeholder="e.g., Percentage Calculator — Free Online Tool"
              className={inputCls}
            />
          </label>
          <label className="block text-xs font-semibold text-slate-700">
            Tool meta description
            <textarea
              rows={3}
              value={toolForm.seoDescription}
              onChange={(e) =>
                setToolForm((p) => ({ ...p, seoDescription: e.target.value }))
              }
              placeholder="Concise 140–160 character summary for search results"
              className={inputCls}
            />
          </label>
          <label className="block text-xs font-semibold text-slate-700">
            Tool OG image URL
            <input
              value={toolForm.ogImage}
              onChange={(e) => setToolForm((p) => ({ ...p, ogImage: e.target.value }))}
              placeholder="Optional tool-specific share image"
              className={inputCls}
            />
          </label>
          <label className="flex items-center gap-2.5 text-xs font-medium text-slate-700">
            <input
              type="checkbox"
              checked={toolForm.noIndex}
              onChange={(e) => setToolForm((p) => ({ ...p, noIndex: e.target.checked }))}
              className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
            />
            Exclude this tool from search indexing (noindex)
          </label>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={busy || !selectedToolId}
              className="rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-blue-700 disabled:opacity-60"
            >
              {busy ? 'Saving...' : 'Save Tool SEO'}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
