import React, { useState } from 'react';
import { Property } from '../../services/mockPropertyService';
import { LandingPageContent } from '../../services/aiLandingPageService';
import { ImageCarousel } from './ImageCarousel';
import { VideoPlayer, VideoGallery } from './VideoPlayer';
import { RuralPropertyCard } from './RuralPropertyCard';
import { motion, AnimatePresence } from 'framer-motion';
import { createLead } from '../../services/leadService';
import { automateLeadResponse } from '../../services/evolutionService';
import { LeadStatus } from '../../types';

interface LandingPagePreviewProps {
  property: Property;
  content: LandingPageContent;
  videos?: Array<{
    url: string;
    title: string;
    thumbnail?: string;
  }>;
  ruralData?: any;
  onBack: () => void;
  onPublish: () => void;
  isSaving?: boolean;
  isPublishing?: boolean;
  savedId?: string | null;
  tenantId?: string;
}

export const LandingPagePreview: React.FC<LandingPagePreviewProps> = ({
  property,
  content,
  videos,
  ruralData,
  onBack,
  onPublish,
  isSaving = false,
  isPublishing = false,
  savedId = null,
  tenantId,
}) => {
  const [showLeadForm, setShowLeadForm] = useState(false);
  const [leadName, setLeadName] = useState('');
  const [leadPhone, setLeadPhone] = useState('');
  const [leadEmail, setLeadEmail] = useState('');
  const [isSubmittingLead, setIsSubmittingLead] = useState(false);
  const [leadSubmitted, setLeadSubmitted] = useState(false);

  const handleLeadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmittingLead(true);
    
    try {
      // 1. Create Lead in database
      const newLead = await createLead({
        name: leadName,
        phone: leadPhone,
        email: leadEmail,
        status: LeadStatus.NEW,
        source: 'LANDING_PAGE',
        tenant_id: tenantId,
        source_detail: property.title,
        interested_property_id: property.id !== 'preview' ? property.id : undefined
      });

      if (newLead) {
        // 2. Trigger Automation (WhatsApp + Funnel Advance)
        await automateLeadResponse(newLead);
        setLeadSubmitted(true);
        setTimeout(() => {
          setShowLeadForm(false);
          setLeadSubmitted(false);
          setLeadName('');
          setLeadPhone('');
          setLeadEmail('');
        }, 5000);
      }
    } catch (error) {
      console.error('Error submitting lead:', error);
    } finally {
      setIsSubmittingLead(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Fixed Header with Actions */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-white border-b shadow-sm">
        <div className="max-w-7xl mx-auto px-8 py-4 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-black text-slate-800">
              ✨ Preview da Landing Page
            </h2>
            <p className="text-sm text-slate-600">
              {savedId 
                ? '✅ Salvo no banco de dados' 
                : isSaving 
                  ? '💾 Salvando...' 
                  : 'Visualização em tempo real'}
            </p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={onBack}
              className="px-6 py-3 bg-slate-200 text-slate-700 font-bold rounded-lg hover:bg-slate-300 transition-colors"
            >
              ← Voltar
            </button>
            <button
              onClick={onPublish}
              disabled={!savedId || isPublishing}
              className={`px-6 py-3 font-bold rounded-lg transition-all ${
                savedId && !isPublishing
                  ? 'bg-gradient-to-r from-emerald-500 to-emerald-600 text-white hover:from-emerald-600 hover:to-emerald-700'
                  : 'bg-slate-300 text-slate-500 cursor-not-allowed'
              }`}
            >
              {isPublishing ? '⏳ Publicando...' : '📤 Publicar'}
            </button>
          </div>
        </div>
      </div>

      {/* Content - Full Width */}
      <div className="pt-20">
        {/* Hero Section with Carousel */}
        <section className="relative">
          <ImageCarousel
            images={property.images}
            title={property.title}
            autoplay={true}
            showThumbs={true}
          />
          
          {/* Overlay Content */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/70 flex items-center justify-center pointer-events-none">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center px-8 max-w-5xl"
            >
              <h1 className="text-5xl md:text-7xl font-black text-white mb-6 leading-tight drop-shadow-2xl">
                {content.hero.headline}
              </h1>
              <p className="text-xl md:text-3xl text-white/95 mb-8 drop-shadow-lg">
                {content.hero.subheadline}
              </p>
              <button 
                onClick={() => setShowLeadForm(true)}
                className="px-12 py-5 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white font-black text-xl rounded-xl hover:from-emerald-600 hover:to-emerald-700 transition-all shadow-2xl pointer-events-auto"
              >
                {content.hero.cta}
              </button>
            </motion.div>
          </div>
        </section>

        {/* Quick Info Bar */}
        <section className="bg-slate-900 text-white py-8">
          <div className="max-w-7xl mx-auto px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              <div>
                <p className="text-3xl font-black text-emerald-400">
                  {property.area} {property.areaUnit}
                </p>
                <p className="text-sm text-slate-400 mt-1">Área Total</p>
              </div>
              <div>
                <p className="text-3xl font-black text-emerald-400">
                  R$ {property.price.toLocaleString('pt-BR')}
                </p>
                <p className="text-sm text-slate-400 mt-1">Preço</p>
              </div>
              <div>
                <p className="text-3xl font-black text-emerald-400">
                  {property.location.city}
                </p>
                <p className="text-sm text-slate-400 mt-1">Localização</p>
              </div>
              <div>
                <p className="text-3xl font-black text-emerald-400">
                  {property.category}
                </p>
                <p className="text-sm text-slate-400 mt-1">Tipo</p>
              </div>
            </div>
          </div>
        </section>

        {/* Video Section */}
        {videos && videos.length > 0 && (
          <section className="py-16 bg-slate-50">
            <div className="max-w-7xl mx-auto px-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-12"
              >
                <h2 className="text-4xl font-black text-slate-800 mb-4">
                  🎥 Tour Virtual
                </h2>
                <p className="text-lg text-slate-600">
                  Conheça cada detalhe da propriedade
                </p>
              </motion.div>
              <VideoGallery videos={videos} />
            </div>
          </section>
        )}

        {/* Rural Data Card */}
        {ruralData && property.category === 'RURAL' && (
          <RuralPropertyCard data={ruralData} />
        )}

        {/* Features Grid */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-4xl font-black text-slate-800 mb-4">
                ✨ Destaques
              </h2>
              <p className="text-lg text-slate-600">
                O que torna esta propriedade única
              </p>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {content.features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-gradient-to-br from-slate-50 to-slate-100 p-8 rounded-2xl hover:shadow-xl transition-shadow"
                >
                  <div className="text-5xl mb-4">{feature.icon}</div>
                  <h3 className="text-xl font-bold text-slate-800 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-slate-600">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Description - Storytelling */}
        <section className="py-16 bg-gradient-to-br from-emerald-50 to-green-50">
          <div className="max-w-4xl mx-auto px-8">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="space-y-6 text-lg text-slate-700 leading-relaxed"
            >
              <p className="text-2xl font-bold text-slate-800 mb-6">
                {content.description.intro}
              </p>
              <p>{content.description.story}</p>
              <p className="text-xl font-semibold text-emerald-700">
                {content.description.conclusion}
              </p>
            </motion.div>
          </div>
        </section>

        {/* Benefits List */}
        {content.benefits && content.benefits.length > 0 && (
          <section className="py-16 bg-white">
            <div className="max-w-4xl mx-auto px-8">
              <h2 className="text-4xl font-black text-slate-800 mb-8 text-center">
                💎 Benefícios Exclusivos
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {content.benefits.map((benefit, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                    className="flex items-center gap-3 bg-emerald-50 p-4 rounded-lg"
                  >
                    <span className="text-2xl">✓</span>
                    <span className="font-semibold text-slate-700">{benefit}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Final CTA */}
        <section className="bg-gradient-to-r from-emerald-600 via-green-600 to-emerald-600 py-20 text-center text-white">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto px-8"
          >
            <h2 className="text-4xl md:text-5xl font-black mb-6">
              {content.callToAction.urgency}
            </h2>
            <p className="text-xl mb-8 text-white/90">
              Entre em contato agora e garanta esta oportunidade única
            </p>
            <button 
              onClick={() => setShowLeadForm(true)}
              className="px-12 py-5 bg-white text-emerald-600 font-black text-xl rounded-xl hover:bg-slate-100 transition-all shadow-2xl"
            >
              {content.callToAction.primary}
            </button>
          </motion.div>
        </section>

        {/* Footer */}
        <footer className="bg-slate-900 text-white py-8">
          <div className="max-w-7xl mx-auto px-8 text-center">
            <p className="text-slate-400">
              © 2026 Imobiliária. Todos os direitos reservados.
            </p>
            {savedId && (
              <p className="text-xs text-emerald-400 mt-2">
                URL: /lp/{property.title.toLowerCase().replace(/\s+/g, '-')}
              </p>
            )}
          </div>
        </footer>
      </div>

      {/* Lead Form Modal */}
      <AnimatePresence>
        {showLeadForm && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden"
            >
              <div className="p-8">
                {leadSubmitted ? (
                  <div className="text-center py-8">
                    <div className="text-6xl mb-4">✅</div>
                    <h3 className="text-2xl font-bold text-slate-800 mb-2">Mensagem Enviada!</h3>
                    <p className="text-slate-600">Verifique seu WhatsApp, acabamos de te enviar uma mensagem inicial.</p>
                  </div>
                ) : (
                  <>
                    <div className="flex justify-between items-center mb-6">
                      <h3 className="text-2xl font-black text-slate-800">Tenho interesse</h3>
                      <button onClick={() => setShowLeadForm(false)} className="text-slate-400 hover:text-slate-600 text-2xl">×</button>
                    </div>
                    
                    <form onSubmit={handleLeadSubmit} className="space-y-4">
                      <div>
                        <label className="block text-sm font-bold text-slate-700 mb-1">Nome Completo</label>
                        <input 
                          type="text" 
                          required 
                          value={leadName}
                          onChange={(e) => setLeadName(e.target.value)}
                          className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-emerald-500/20 outline-none" 
                          placeholder="Seu nome" 
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-slate-700 mb-1">WhatsApp (com DDD)</label>
                        <input 
                          type="tel" 
                          required 
                          value={leadPhone}
                          onChange={(e) => setLeadPhone(e.target.value)}
                          className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-emerald-500/20 outline-none" 
                          placeholder="Ex: 11999999999" 
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-slate-700 mb-1">E-mail (opcional)</label>
                        <input 
                          type="email" 
                          value={leadEmail}
                          onChange={(e) => setLeadEmail(e.target.value)}
                          className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-emerald-500/20 outline-none" 
                          placeholder="seu@email.com" 
                        />
                      </div>
                      <button 
                        type="submit"
                        disabled={isSubmittingLead}
                        className="w-full py-4 bg-emerald-600 text-white font-black text-lg rounded-xl hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-200 disabled:opacity-50"
                      >
                        {isSubmittingLead ? 'Enviando...' : 'Quero saber mais'}
                      </button>
                      <p className="text-[10px] text-slate-400 text-center mt-4 uppercase font-bold tracking-widest">
                        Atendimento imediato via WhatsApp
                      </p>
                    </form>
                  </>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
