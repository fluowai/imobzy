import React, { useState, useEffect } from 'react';
import { 
  getLandingPages, 
  deleteLandingPage, 
  toggleLandingPagePublish,
  getLandingPageAnalytics 
} from '../../services/landingPageDatabaseService';
import type { LandingPage } from '../../services/landingPageDatabaseService';
import { motion } from 'framer-motion';

export function LandingPagesManager() {
  const [landingPages, setLandingPages] = useState<LandingPage[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'published' | 'draft'>('all');
  const [sortBy, setSortBy] = useState<'recent' | 'views' | 'leads'>('recent');

  useEffect(() => {
    loadLandingPages();
  }, []);

  const loadLandingPages = async () => {
    setLoading(true);
    const pages = await getLandingPages();
    setLandingPages(pages);
    setLoading(false);
  };

  const handleTogglePublish = async (id: string) => {
    const updated = await toggleLandingPagePublish(id);
    if (updated) {
      loadLandingPages();
    }
  };

  const handleDelete = async (id: string, title: string) => {
    if (confirm(`Tem certeza que deseja excluir "${title}"?`)) {
      const success = await deleteLandingPage(id);
      if (success) {
        loadLandingPages();
      }
    }
  };

  const handleCopyUrl = (slug: string) => {
    const url = `${window.location.origin}/lp/${slug}`;
    navigator.clipboard.writeText(url);
    alert('URL copiada para área de transferência!');
  };

  const filteredPages = landingPages
    .filter(page => {
      if (filter === 'published') return page.is_published;
      if (filter === 'draft') return !page.is_published;
      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'views') return (b.views_count || 0) - (a.views_count || 0);
      if (sortBy === 'leads') return (b.leads_generated || 0) - (a.leads_generated || 0);
      return new Date(b.created_at || 0).getTime() - new Date(a.created_at || 0).getTime();
    });

  const stats = {
    total: landingPages.length,
    published: landingPages.filter(p => p.is_published).length,
    draft: landingPages.filter(p => !p.is_published).length,
    totalViews: landingPages.reduce((sum, p) => sum + (p.views_count || 0), 0),
    totalLeads: landingPages.reduce((sum, p) => sum + (p.leads_generated || 0), 0),
    avgConversion: landingPages.length > 0 
      ? (landingPages.reduce((sum, p) => sum + (p.conversion_rate || 0), 0) / landingPages.length).toFixed(2)
      : '0.00',
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-emerald-600 mx-auto mb-4"></div>
          <p className="text-slate-600 font-semibold">Carregando landing pages...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-black text-slate-800 mb-2">
            📊 Landing Pages
          </h1>
          <p className="text-slate-600">
            Gerencie suas landing pages e acompanhe o desempenho
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl p-6 shadow-sm border border-slate-200"
          >
            <p className="text-sm font-bold text-slate-500 uppercase mb-2">Total</p>
            <p className="text-3xl font-black text-slate-800">{stats.total}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-xl p-6 shadow-sm border border-emerald-200"
          >
            <p className="text-sm font-bold text-emerald-600 uppercase mb-2">Publicadas</p>
            <p className="text-3xl font-black text-emerald-600">{stats.published}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-xl p-6 shadow-sm border border-slate-200"
          >
            <p className="text-sm font-bold text-slate-500 uppercase mb-2">Rascunhos</p>
            <p className="text-3xl font-black text-slate-600">{stats.draft}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-xl p-6 shadow-sm border border-blue-200"
          >
            <p className="text-sm font-bold text-blue-600 uppercase mb-2">Visualizações</p>
            <p className="text-3xl font-black text-blue-600">{stats.totalViews.toLocaleString()}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-xl p-6 shadow-sm border border-purple-200"
          >
            <p className="text-sm font-bold text-purple-600 uppercase mb-2">Leads</p>
            <p className="text-3xl font-black text-purple-600">{stats.totalLeads}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-white rounded-xl p-6 shadow-sm border border-orange-200"
          >
            <p className="text-sm font-bold text-orange-600 uppercase mb-2">Conversão Média</p>
            <p className="text-3xl font-black text-orange-600">{stats.avgConversion}%</p>
          </motion.div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl p-6 shadow-sm border mb-6">
          <div className="flex flex-wrap gap-4 items-center justify-between">
            <div className="flex gap-2">
              <button
                onClick={() => setFilter('all')}
                className={`px-4 py-2 rounded-lg font-bold transition-colors ${
                  filter === 'all'
                    ? 'bg-slate-800 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                Todas ({stats.total})
              </button>
              <button
                onClick={() => setFilter('published')}
                className={`px-4 py-2 rounded-lg font-bold transition-colors ${
                  filter === 'published'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-emerald-50 text-emerald-600 hover:bg-emerald-100'
                }`}
              >
                Publicadas ({stats.published})
              </button>
              <button
                onClick={() => setFilter('draft')}
                className={`px-4 py-2 rounded-lg font-bold transition-colors ${
                  filter === 'draft'
                    ? 'bg-slate-600 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                Rascunhos ({stats.draft})
              </button>
            </div>

            <div className="flex gap-2 items-center">
              <span className="text-sm font-semibold text-slate-600">Ordenar:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="px-4 py-2 rounded-lg border border-slate-300 font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <option value="recent">Mais Recentes</option>
                <option value="views">Mais Visualizadas</option>
                <option value="leads">Mais Leads</option>
              </select>
            </div>
          </div>
        </div>

        {/* Landing Pages List */}
        {filteredPages.length === 0 ? (
          <div className="bg-white rounded-xl p-12 shadow-sm border text-center">
            <div className="text-6xl mb-4">📄</div>
            <h3 className="text-2xl font-bold text-slate-800 mb-2">
              Nenhuma landing page encontrada
            </h3>
            <p className="text-slate-600 mb-6">
              {filter === 'all' 
                ? 'Crie sua primeira landing page para começar!'
                : `Nenhuma landing page ${filter === 'published' ? 'publicada' : 'em rascunho'} ainda.`}
            </p>
            <a
              href="#/landing-page"
              className="inline-block px-6 py-3 bg-emerald-600 text-white font-bold rounded-lg hover:bg-emerald-700 transition-colors"
            >
              + Criar Landing Page
            </a>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredPages.map((page, index) => (
              <motion.div
                key={page.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bg-white rounded-xl p-6 shadow-sm border hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between gap-4">
                  {/* Info */}
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl font-bold text-slate-800">
                        {page.title}
                      </h3>
                      {page.is_published ? (
                        <span className="px-3 py-1 bg-emerald-100 text-emerald-700 text-xs font-bold rounded-full">
                          ✓ PUBLICADA
                        </span>
                      ) : (
                        <span className="px-3 py-1 bg-slate-100 text-slate-600 text-xs font-bold rounded-full">
                          RASCUNHO
                        </span>
                      )}
                      {page.generated_by_ai && (
                        <span className="px-3 py-1 bg-purple-100 text-purple-700 text-xs font-bold rounded-full">
                          🤖 IA
                        </span>
                      )}
                    </div>

                    <p className="text-sm text-slate-600 mb-4">
                      <span className="font-semibold">URL:</span> /lp/{page.slug}
                    </p>

                    {/* Stats */}
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                      <div>
                        <p className="text-xs font-bold text-slate-500 uppercase mb-1">Visualizações</p>
                        <p className="text-2xl font-black text-blue-600">{page.views_count || 0}</p>
                      </div>
                      <div>
                        <p className="text-xs font-bold text-slate-500 uppercase mb-1">Visitantes</p>
                        <p className="text-2xl font-black text-cyan-600">{page.unique_visitors || 0}</p>
                      </div>
                      <div>
                        <p className="text-xs font-bold text-slate-500 uppercase mb-1">Leads</p>
                        <p className="text-2xl font-black text-purple-600">{page.leads_generated || 0}</p>
                      </div>
                      <div>
                        <p className="text-xs font-bold text-slate-500 uppercase mb-1">Conversão</p>
                        <p className="text-2xl font-black text-orange-600">{page.conversion_rate || 0}%</p>
                      </div>
                      <div>
                        <p className="text-xs font-bold text-slate-500 uppercase mb-1">Criada em</p>
                        <p className="text-sm font-bold text-slate-700">
                          {new Date(page.created_at || '').toLocaleDateString('pt-BR')}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col gap-2">
                    {page.is_published && (
                      <button
                        onClick={() => handleCopyUrl(page.slug)}
                        className="px-4 py-2 bg-blue-50 text-blue-600 font-bold rounded-lg hover:bg-blue-100 transition-colors text-sm whitespace-nowrap"
                      >
                        📋 Copiar URL
                      </button>
                    )}
                    <button
                      onClick={() => handleTogglePublish(page.id)}
                      className={`px-4 py-2 font-bold rounded-lg transition-colors text-sm whitespace-nowrap ${
                        page.is_published
                          ? 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                          : 'bg-emerald-50 text-emerald-600 hover:bg-emerald-100'
                      }`}
                    >
                      {page.is_published ? '👁️ Despublicar' : '🚀 Publicar'}
                    </button>
                    <button
                      onClick={() => handleDelete(page.id, page.title)}
                      className="px-4 py-2 bg-red-50 text-red-600 font-bold rounded-lg hover:bg-red-100 transition-colors text-sm whitespace-nowrap"
                    >
                      🗑️ Excluir
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
