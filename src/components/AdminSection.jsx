import React from 'react';
import DashboardPanel from '../features/dashboard/DashboardPanel.jsx';
import ToolsPanel from '../features/tools-management/ToolsPanel.jsx';
import CategoriesPanel from '../features/categories-management/CategoriesPanel.jsx';
import ArticlesPanel from '../features/articles-management/ArticlesPanel.jsx';
import AnalyticsPanel from '../features/analytics/AnalyticsPanel.jsx';
import FeedbackPanel from '../features/feedback/FeedbackPanel.jsx';
import AdSettingsPanel from '../features/settings/AdSettingsPanel.jsx';
import SeoPanel from '../features/settings/SeoPanel.jsx';
import WebsiteSettingsPanel from '../features/settings/WebsiteSettingsPanel.jsx';
import RatesPanel from '../features/settings/RatesPanel.jsx';

export default function AdminSection({ section, data, actions }) {
  switch (section) {
    case 'dashboard':
      return <DashboardPanel summary={data.summary} onSelect={actions.selectSection} />;
    case 'tools':
      return (
        <ToolsPanel
          rows={data.rows}
          categories={data.categories}
          showForm={data.showForm}
          busy={data.busy}
          onToggleForm={actions.toggleForm}
          onCancel={actions.cancelForm}
          onSave={actions.createTool}
          onUpdate={actions.updateTool}
          onActivate={actions.toggleTool}
          onDelete={actions.deleteTool}
        />
      );
    case 'categories':
      return (
        <CategoriesPanel
          rows={data.rows}
          showForm={data.showForm}
          busy={data.busy}
          onToggleForm={actions.toggleForm}
          onCancel={actions.cancelForm}
          onSave={actions.createCategory}
          onUpdate={actions.updateCategory}
          onToggleActive={actions.toggleCategory}
          onDelete={actions.deleteCategory}
        />
      );
    case 'articles':
      return (
        <ArticlesPanel
          rows={data.rows}
          showForm={data.showForm}
          busy={data.busy}
          onToggleForm={actions.toggleForm}
          onCancel={actions.cancelForm}
          onSave={actions.createArticle}
          onUpdate={actions.updateArticle}
          onPublish={actions.toggleArticle}
          onDelete={actions.deleteArticle}
        />
      );
    case 'seo':
      return (
        <SeoPanel
          seoSettings={data.seoSettings}
          setSeoSettings={actions.setSeoSettings}
          tools={data.toolsList}
          busy={data.busy}
          onSaveSeo={actions.saveSeoSettings}
          onSaveToolSeo={actions.updateTool}
        />
      );
    case 'rates':
      return (
        <RatesPanel
          ratesData={data.ratesData}
          busy={data.busy}
          onSave={actions.saveRates}
          onRefresh={actions.refreshRates}
        />
      );
    case 'site':
      return (
        <WebsiteSettingsPanel
          siteSettings={data.siteSettings}
          setSiteSettings={actions.setSiteSettings}
          busy={data.busy}
          onSave={actions.saveSiteSettings}
        />
      );
    case 'analytics':
      return <AnalyticsPanel rows={data.rows} />;
    case 'feedback':
      return <FeedbackPanel rows={data.rows} onStatusChange={actions.updateFeedback} />;
    case 'settings':
      return (
        <AdSettingsPanel
          settings={data.settings}
          setSettings={actions.setSettings}
          busy={data.busy}
          onSave={actions.saveSettings}
        />
      );
    default:
      return null;
  }
}
