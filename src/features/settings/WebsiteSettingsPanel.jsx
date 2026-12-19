import React from 'react';

const EMPTY_SITE = {
  siteName: 'DailyTools Hub',
  description:
    'A free online tools platform with useful calculators, converters, image tools, text utilities and more.',
  contactEmail: '',
  logoUrl: '',
  faviconUrl: '/favicon.svg',
  ga4MeasurementId: '',
  searchConsoleCode: '',
  maintenanceMode: false,
  socialLinks: {
    youtube: '',
    facebook: '',
    x: '',
    pinterest: '',
  },
};

const inputCls =
  'mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20';

export default function WebsiteSettingsPanel({ siteSettings, setSiteSettings, busy, onSave }) {
  const s = {
    ...EMPTY_SITE,
    ...(siteSettings || {}),
    socialLinks: {
      ...EMPTY_SITE.socialLinks,
      ...(siteSettings?.socialLinks || {}),
    },
  };

  function updateField(key, value) {
    setSiteSettings((prev) => ({ ...(prev || {}), [key]: value }));
  }

  function updateSocial(key, value) {
    setSiteSettings((prev) => ({
      ...(prev || {}),
      socialLinks: {
        ...(prev?.socialLinks || {}),
        [key]: value,
      },
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    onSave(s);
  }

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-base font-bold text-slate-900">Website Settings &amp; Analytics</h2>

      {s.maintenanceMode && (
        <div className="mt-3 rounded-lg border border-amber-300 bg-amber-50 px-3.5 py-2.5 text-xs text-amber-900">
          <strong>Maintenance mode is ON:</strong> Public visitors will see the maintenance notice
          banner until you disable it.
        </div>
      )}

      <form className="mt-4 space-y-5" onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className="block text-xs font-semibold text-slate-700">
            Website name
            <input
              value={s.siteName}
              onChange={(e) => updateField('siteName', e.target.value)}
              required
              className={inputCls}
            />
          </label>
          <label className="block text-xs font-semibold text-slate-700">
            Contact email
            <input
              type="email"
              value={s.contactEmail}
              onChange={(e) => updateField('contactEmail', e.target.value)}
              placeholder="support@dailytoolshub.com"
              className={inputCls}
            />
          </label>
          <label className="block text-xs font-semibold text-slate-700 sm:col-span-2">
            Website description
            <textarea
              rows={2}
              value={s.description}
              onChange={(e) => updateField('description', e.target.value)}
              className={inputCls}
            />
          </label>
          <label className="block text-xs font-semibold text-slate-700">
            Logo URL
            <input
              value={s.logoUrl}
              onChange={(e) => updateField('logoUrl', e.target.value)}
              placeholder="/logo.svg or https://..."
              className={inputCls}
            />
          </label>
          <label className="block text-xs font-semibold text-slate-700">
            Favicon URL
            <input
              value={s.faviconUrl}
              onChange={(e) => updateField('faviconUrl', e.target.value)}
              placeholder="/favicon.svg"
              className={inputCls}
            />
          </label>

          <div className="border-t border-slate-100 pt-3 sm:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Google Analytics 4 &amp; Search Console
            </h3>
          </div>

          <label className="block text-xs font-semibold text-slate-700">
            GA4 Measurement ID
            <input
              value={s.ga4MeasurementId}
              onChange={(e) => updateField('ga4MeasurementId', e.target.value)}
              placeholder="G-XXXXXXXXXX"
              className={inputCls}
            />
          </label>
          <label className="block text-xs font-semibold text-slate-700">
            Search Console Verification Meta
            <input
              value={s.searchConsoleCode}
              onChange={(e) => updateField('searchConsoleCode', e.target.value)}
              placeholder="google-site-verification token"
              className={inputCls}
            />
          </label>

          <div className="border-t border-slate-100 pt-3 sm:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Social Media Links
            </h3>
          </div>

          <label className="block text-xs font-semibold text-slate-700">
            YouTube URL
            <input
              value={s.socialLinks.youtube}
              onChange={(e) => updateSocial('youtube', e.target.value)}
              placeholder="https://youtube.com/..."
              className={inputCls}
            />
          </label>
          <label className="block text-xs font-semibold text-slate-700">
            Facebook URL
            <input
              value={s.socialLinks.facebook}
              onChange={(e) => updateSocial('facebook', e.target.value)}
              placeholder="https://facebook.com/..."
              className={inputCls}
            />
          </label>
          <label className="block text-xs font-semibold text-slate-700">
            X / Twitter URL
            <input
              value={s.socialLinks.x}
              onChange={(e) => updateSocial('x', e.target.value)}
              placeholder="https://x.com/..."
              className={inputCls}
            />
          </label>
          <label className="block text-xs font-semibold text-slate-700">
            Pinterest URL
            <input
              value={s.socialLinks.pinterest}
              onChange={(e) => updateSocial('pinterest', e.target.value)}
              placeholder="https://pinterest.com/..."
              className={inputCls}
            />
          </label>

          <div className="border-t border-slate-100 pt-3 sm:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Maintenance Mode
            </h3>
          </div>

          <label className="flex items-center gap-2.5 text-xs font-medium text-slate-700 sm:col-span-2">
            <input
              type="checkbox"
              checked={Boolean(s.maintenanceMode)}
              onChange={(e) => updateField('maintenanceMode', e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
            />
            Enable public maintenance banner
          </label>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={busy}
            className="rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-blue-700 disabled:opacity-60"
          >
            {busy ? 'Saving...' : 'Save Website Settings'}
          </button>
        </div>
      </form>
    </section>
  );
}
