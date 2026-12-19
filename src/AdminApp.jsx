import React, { useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import AdminLogin from './components/AdminLogin.jsx';
import AdminSidebar, { AdminHeader } from './components/AdminSidebar.jsx';
import AdminSection from './components/AdminSection.jsx';
import { adminApi } from './services/adminApi.js';

const initialSettings = {
  enabled: false,
  publisherId: '',
  placements: { banner: '', result: '', inArticle: '', sidebar: '', footer: '' },
};

export default function AdminApp() {
  const [section, setSection] = useState('dashboard');
  const [user, setUser] = useState(null);
  const [booting, setBooting] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [summary, setSummary] = useState(null);
  const [rows, setRows] = useState([]);
  const [categories, setCategories] = useState([]);
  const [toolsList, setToolsList] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [settings, setSettings] = useState(initialSettings);
  const [seoSettings, setSeoSettings] = useState(null);
  const [siteSettings, setSiteSettings] = useState(null);
  const [ratesData, setRatesData] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    adminApi('/auth/me')
      .then(setUser)
      .catch(() => {})
      .finally(() => setBooting(false));
  }, []);

  useEffect(() => {
    if (!user) return;
    let cancelled = false;
    setError('');
    setRows([]);
    const endpoints = {
      dashboard: '/admin/dashboard',
      tools: '/admin/tools',
      categories: '/admin/categories',
      articles: '/admin/articles',
      seo: '/admin/settings/seo',
      rates: '/admin/rates',
      site: '/admin/settings/site',
      analytics: '/analytics',
      feedback: '/feedback',
      settings: '/admin/settings/ads',
    };
    const endpoint = endpoints[section];
    if (endpoint) {
      adminApi(endpoint)
        .then((result) => {
          if (cancelled) return;
          if (section === 'dashboard') setSummary(result);
          else if (section === 'settings') setSettings(result);
          else if (section === 'seo') setSeoSettings(result);
          else if (section === 'rates') setRatesData(result);
          else if (section === 'site') setSiteSettings(result);
          else if (section === 'categories') {
            setRows(result);
            setCategories(result);
          } else setRows(section === 'feedback' ? result.items || [] : result);
        })
        .catch((requestError) => {
          if (!cancelled) setError(requestError.message);
        });
    }
    if (section === 'tools') {
      adminApi('/admin/categories')
        .then((result) => {
          if (!cancelled) setCategories(result);
        })
        .catch(() => {});
    }
    if (section === 'seo') {
      adminApi('/admin/tools')
        .then((result) => {
          if (!cancelled) setToolsList(result);
        })
        .catch(() => {});
    }
    return () => {
      cancelled = true;
    };
  }, [section, user, reloadKey]);

  async function login(event) {
    event.preventDefault();
    setBusy(true);
    setError('');
    const form = new FormData(event.currentTarget);
    try {
      const result = await adminApi('/auth/login', {
        method: 'POST',
        body: { email: form.get('email'), password: form.get('password') },
      });
      setUser(result);
      setNotice('Signed in successfully.');
    } catch (loginError) {
      setError(loginError.message);
    } finally {
      setBusy(false);
    }
  }

  async function logout() {
    try {
      await adminApi('/auth/logout', { method: 'POST' });
    } finally {
      setUser(null);
      setRows([]);
    }
  }

  async function save(path, method, body) {
    setBusy(true);
    setError('');
    setNotice('');
    try {
      await adminApi(path, { method, body });
      setNotice('Saved successfully.');
      setShowForm(false);
      setReloadKey((k) => k + 1);
    } catch (saveError) {
      setError(saveError.message);
    } finally {
      setBusy(false);
    }
  }

  function selectSection(nextSection) {
    setSection(nextSection);
    setShowForm(false);
    setNotice('');
  }

  const actions = {
    selectSection,
    toggleForm: () => setShowForm((value) => !value),
    cancelForm: () => setShowForm(false),
    createTool: (body) => save('/admin/tools', 'POST', body),
    updateTool: (id, body) => save(`/admin/tools/${id}`, 'PATCH', body),
    toggleTool: (tool) => save(`/admin/tools/${tool._id}`, 'PATCH', { isActive: !tool.isActive }),
    deleteTool: (tool) => {
      if (window.confirm(`Delete tool "${tool.name}" permanently?`)) {
        save(`/admin/tools/${tool._id}/permanent`, 'DELETE');
      }
    },
    createCategory: (body) => save('/admin/categories', 'POST', body),
    updateCategory: (id, body) => save(`/admin/categories/${id}`, 'PATCH', body),
    toggleCategory: (cat) =>
      save(`/admin/categories/${cat._id}`, 'PATCH', { isActive: !cat.isActive }),
    deleteCategory: (cat) => {
      if (window.confirm(`Delete category "${cat.name}"?`)) {
        save(`/admin/categories/${cat._id}`, 'DELETE');
      }
    },
    createArticle: (body) => save('/admin/articles', 'POST', body),
    updateArticle: (id, body) => save(`/admin/articles/${id}`, 'PATCH', body),
    toggleArticle: (article) =>
      save(
        `/admin/articles/${article._id}/${article.status === 'published' ? 'unpublish' : 'publish'}`,
        'POST',
        {},
      ),
    deleteArticle: (article) => {
      if (window.confirm(`Delete article "${article.title}"?`)) {
        save(`/admin/articles/${article._id}`, 'DELETE');
      }
    },
    updateFeedback: (feedback, status) => save(`/feedback/${feedback._id}`, 'PATCH', { status }),
    setSettings,
    saveSettings: () => save('/admin/settings/ads', 'PUT', settings),
    setSeoSettings,
    saveSeoSettings: (body) => save('/admin/settings/seo', 'PUT', body),
    setSiteSettings,
    saveSiteSettings: (body) => save('/admin/settings/site', 'PUT', body),
    saveRates: (body) => save('/admin/rates', 'PUT', body),
    refreshRates: () => save('/admin/rates/refresh', 'POST', {}),
  };

  if (booting) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 text-sm font-medium text-slate-500">
        Loading admin session…
      </div>
    );
  }
  if (!user) return <AdminLogin busy={busy} error={error} onSubmit={login} />;

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 lg:flex-row">
      <AdminSidebar user={user} section={section} onSelect={selectSection} onLogout={logout} />
      <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-10 lg:py-8">
        <div className="mx-auto max-w-6xl">
          <AdminHeader section={section} role={user.role} />
          {error && (
            <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700">
              {error}
            </div>
          )}
          {notice && (
            <div className="mb-4 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-medium text-emerald-700">
              <Check className="h-4 w-4 shrink-0" />
              <span>{notice}</span>
            </div>
          )}
          <AdminSection
            section={section}
            data={{
              summary,
              rows,
              categories,
              toolsList,
              showForm,
              busy,
              settings,
              seoSettings,
              siteSettings,
              ratesData,
            }}
            actions={actions}
          />
        </div>
      </main>
    </div>
  );
}
