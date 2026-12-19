import React, { useState } from 'react';
import { ExternalLink, Pencil, Plus, Trash2 } from 'lucide-react';
import { publicSiteUrl } from '../../services/adminApi.js';

export default function ArticlesPanel({
  rows,
  showForm,
  busy,
  onToggleForm,
  onSave,
  onUpdate,
  onCancel,
  onPublish,
  onDelete,
}) {
  const [editing, setEditing] = useState(null);

  const openAdd = () => {
    setEditing(null);
    onToggleForm();
  };

  const openEdit = (row) => {
    setEditing(row);
    if (!showForm) onToggleForm();
  };

  const handleClose = () => {
    setEditing(null);
    onCancel();
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-base font-bold text-slate-900">Blog &amp; Guides ({rows.length})</h2>
        <button
          onClick={openAdd}
          className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-blue-700"
        >
          <Plus className="h-4 w-4" />
          Add article
        </button>
      </div>

      {showForm && (
        <ArticleForm
          initial={editing}
          busy={busy}
          onCancel={handleClose}
          onSave={async (payload) => {
            if (editing) await onUpdate(editing._id, payload);
            else await onSave(payload);
            setEditing(null);
          }}
        />
      )}

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-4 py-3">Article</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Published</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rows.map((row) => (
                <tr key={row._id} className="hover:bg-slate-50/70">
                  <td className="px-4 py-3">
                    <div className="font-semibold text-slate-900">{row.title}</div>
                    <div className="mt-0.5 text-[11px] text-slate-400">/articles/{row.slug}</div>
                  </td>
                  <td className="px-4 py-3 text-slate-600">
                    {row.category || 'DailyTools guide'}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold capitalize ${
                        row.status === 'published'
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {row.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-slate-600">
                    {row.publishedAt ? new Date(row.publishedAt).toLocaleDateString() : '—'}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <button
                        className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-medium text-slate-700 transition hover:bg-slate-50"
                        onClick={() => openEdit(row)}
                      >
                        <Pencil className="h-3 w-3" /> Edit
                      </button>
                      <button
                        className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-medium text-slate-700 transition hover:bg-slate-50"
                        onClick={() => onPublish(row)}
                      >
                        {row.status === 'published' ? 'Unpublish' : 'Publish'}
                      </button>
                      <button
                        className="inline-flex items-center gap-1 rounded-md border border-red-200 bg-white px-2.5 py-1 text-[11px] font-medium text-red-600 transition hover:bg-red-50"
                        onClick={() => {
                          if (window.confirm(`Delete article "${row.title}"?`)) onDelete(row);
                        }}
                      >
                        <Trash2 className="h-3 w-3" /> Delete
                      </button>
                      {row.status === 'published' && (
                        <a
                          href={`${publicSiteUrl}/articles/${row.slug}`}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-medium text-slate-700 transition hover:bg-slate-50"
                        >
                          View <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {!rows.length && (
          <p className="p-8 text-center text-xs text-slate-400">
            No articles yet. Add helpful guides to grow organic search traffic.
          </p>
        )}
      </div>
    </div>
  );
}

function ArticleForm({ initial, busy, onCancel, onSave }) {
  return (
    <form
      key={initial?._id || 'new'}
      className="grid grid-cols-1 gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:grid-cols-2"
      onSubmit={(event) => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        const relatedRaw = String(form.get('relatedTools') || '');
        onSave({
          title: form.get('title'),
          slug: form.get('slug'),
          category: form.get('category') || 'DailyTools guide',
          featuredImage: form.get('featuredImage') || '',
          relatedTools: relatedRaw
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean),
          excerpt: form.get('excerpt'),
          body: form.get('body'),
          seo: {
            title: form.get('seoTitle') || '',
            description: form.get('seoDescription') || '',
          },
        });
      }}
    >
      <label className="block text-xs font-semibold text-slate-700">
        Title
        <input
          name="title"
          defaultValue={initial?.title || ''}
          required
          className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
        />
      </label>
      <label className="block text-xs font-semibold text-slate-700">
        Slug
        <input
          name="slug"
          defaultValue={initial?.slug || ''}
          pattern="[a-z0-9]+(-[a-z0-9]+)*"
          required
          className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
        />
      </label>
      <label className="block text-xs font-semibold text-slate-700">
        Blog category
        <input
          name="category"
          placeholder="e.g. Everyday math"
          defaultValue={initial?.category || 'DailyTools guide'}
          className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
        />
      </label>
      <label className="block text-xs font-semibold text-slate-700">
        Featured image URL (optional)
        <input
          name="featuredImage"
          placeholder="https://..."
          defaultValue={initial?.featuredImage || ''}
          className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
        />
      </label>
      <label className="block text-xs font-semibold text-slate-700 sm:col-span-2">
        Related tool slugs (comma separated)
        <input
          name="relatedTools"
          placeholder="e.g. percentage-calculator, emi-calculator"
          defaultValue={(initial?.relatedTools || []).join(', ')}
          className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
        />
      </label>
      <label className="block text-xs font-semibold text-slate-700 sm:col-span-2">
        Excerpt
        <input
          name="excerpt"
          maxLength="400"
          defaultValue={initial?.excerpt || ''}
          required
          className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
        />
      </label>
      <label className="block text-xs font-semibold text-slate-700 sm:col-span-2">
        Body
        <textarea
          name="body"
          rows="8"
          defaultValue={initial?.body || ''}
          required
          className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
        />
      </label>
      <label className="block text-xs font-semibold text-slate-700">
        SEO title
        <input
          name="seoTitle"
          maxLength="70"
          defaultValue={initial?.seo?.title || ''}
          className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
        />
      </label>
      <label className="block text-xs font-semibold text-slate-700">
        SEO description
        <input
          name="seoDescription"
          maxLength="160"
          defaultValue={initial?.seo?.description || ''}
          className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
        />
      </label>
      <div className="flex justify-end gap-2.5 sm:col-span-2">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
        >
          Cancel
        </button>
        <button
          disabled={busy}
          className="rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-blue-700 disabled:opacity-60"
        >
          {initial ? 'Update article' : 'Save draft'}
        </button>
      </div>
    </form>
  );
}
