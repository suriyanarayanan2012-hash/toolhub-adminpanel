import React, { useState } from 'react';
import { Pencil, Plus, Trash2 } from 'lucide-react';

export default function CategoriesPanel({
  rows,
  showForm,
  busy,
  onToggleForm,
  onSave,
  onUpdate,
  onToggleActive,
  onDelete,
  onCancel,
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
        <h2 className="text-base font-bold text-slate-900">Categories ({rows.length})</h2>
        <button
          onClick={openAdd}
          className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-blue-700"
        >
          <Plus className="h-4 w-4" />
          Add category
        </button>
      </div>

      {showForm && (
        <CategoryForm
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
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Slug</th>
                <th className="px-4 py-3">Icon</th>
                <th className="px-4 py-3">Order</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rows.map((row) => (
                <tr key={row._id} className="hover:bg-slate-50/70">
                  <td className="px-4 py-3">
                    <div className="font-semibold text-slate-900">{row.name}</div>
                    {row.description && (
                      <div className="mt-0.5 text-[11px] text-slate-400">{row.description}</div>
                    )}
                  </td>
                  <td className="px-4 py-3 text-slate-600">{row.slug}</td>
                  <td className="px-4 py-3 text-slate-600">{row.icon || '—'}</td>
                  <td className="px-4 py-3 text-slate-600">{row.sortOrder ?? 0}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                        row.isActive
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {row.isActive ? 'Active' : 'Inactive'}
                    </span>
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
                        onClick={() => onToggleActive(row)}
                      >
                        {row.isActive ? 'Deactivate' : 'Activate'}
                      </button>
                      <button
                        className="inline-flex items-center gap-1 rounded-md border border-red-200 bg-white px-2.5 py-1 text-[11px] font-medium text-red-600 transition hover:bg-red-50"
                        onClick={() => {
                          if (window.confirm(`Delete category "${row.name}"?`)) onDelete(row);
                        }}
                      >
                        <Trash2 className="h-3 w-3" /> Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {!rows.length && (
          <p className="p-8 text-center text-xs text-slate-400">No category records yet.</p>
        )}
      </div>
    </div>
  );
}

function CategoryForm({ initial, busy, onCancel, onSave }) {
  return (
    <form
      key={initial?._id || 'new'}
      className="grid grid-cols-1 gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:grid-cols-2"
      onSubmit={(event) => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        onSave({
          name: form.get('name'),
          slug: form.get('slug'),
          icon: form.get('icon') || '',
          sortOrder: Number(form.get('sortOrder')) || 0,
          description: form.get('description') || '',
          isActive: form.get('isActive') === 'on',
        });
      }}
    >
      <label className="block text-xs font-semibold text-slate-700">
        Name
        <input
          name="name"
          defaultValue={initial?.name || ''}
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
        Icon name
        <input
          name="icon"
          placeholder="e.g. Calculator"
          defaultValue={initial?.icon || ''}
          className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
        />
      </label>
      <label className="block text-xs font-semibold text-slate-700">
        Display order
        <input
          name="sortOrder"
          type="number"
          defaultValue={initial?.sortOrder ?? 0}
          className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
        />
      </label>
      <label className="block text-xs font-semibold text-slate-700 sm:col-span-2">
        Description
        <input
          name="description"
          defaultValue={initial?.description || ''}
          className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
        />
      </label>
      <label className="flex items-center gap-2 text-xs font-medium text-slate-700 sm:col-span-2">
        <input
          type="checkbox"
          name="isActive"
          defaultChecked={initial ? initial.isActive : true}
          className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
        />
        Active category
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
          {initial ? 'Update category' : 'Save category'}
        </button>
      </div>
    </form>
  );
}
