import React, { useState } from 'react';
import { Sparkles, Loader2, RefreshCw, Check, Edit2, AlertCircle } from 'lucide-react';
import { Property } from '../../services/mockPropertyService';
import { LandingPageContent, generateCompleteLandingPage, regenerateSection } from '../../services/aiLandingPageService';

interface AIContentGeneratorProps {
  property: Property;
  onContentGenerated: (content: LandingPageContent) => void;
  onBack: () => void;
}

export function AIContentGenerator({ property, onContentGenerated, onBack }: AIContentGeneratorProps) {
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState('');
  const [content, setContent] = useState<LandingPageContent | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [regeneratingSection, setRegeneratingSection] = useState<string | null>(null);

  const handleGenerate = async () => {
    setIsGenerating(true);
    setError(null);
    setProgress(0);
    
    try {
      const generatedContent = await generateCompleteLandingPage(
        property,
        (step, prog) => {
          setCurrentStep(step);
          setProgress(prog);
        }
      );
      
      setContent(generatedContent);
      setProgress(100);
      setCurrentStep('Concluído!');
    } catch (err: any) {
      setError(err.message || 'Erro ao gerar conteúdo');
      console.error('Generation error:', err);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleRegenerate = async (section: 'hero' | 'description' | 'features' | 'seo') => {
    if (!content) return;
    
    setRegeneratingSection(section);
    try {
      const newSection = await regenerateSection(property, section);
      setContent({
        ...content,
        [section]: newSection,
      });
    } catch (err) {
      console.error('Regeneration error:', err);
    } finally {
      setRegeneratingSection(null);
    }
  };

  const handleUseContent = () => {
    if (content) {
      onContentGenerated(content);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-2xl p-8 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-black mb-2 flex items-center gap-3">
              <Sparkles className="w-8 h-8" />
              Geração de Conteúdo com IA
            </h2>
            <p className="text-white/80">
              {property.title}
            </p>
          </div>
          <button
            onClick={onBack}
            className="px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg font-semibold transition-colors"
          >
            ← Voltar
          </button>
        </div>
      </div>

      {/* Property Preview */}
      <div className="bg-white rounded-xl shadow-sm border p-6">
        <div className="flex gap-6">
          <img
            src={property.images[0]}
            alt={property.title}
            className="w-48 h-32 object-cover rounded-lg"
          />
          <div className="flex-1">
            <h3 className="font-bold text-xl text-slate-800 mb-2">{property.title}</h3>
            <p className="text-slate-600 text-sm mb-3">{property.description}</p>
            <div className="flex gap-4 text-sm">
              <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full font-semibold">
                {property.category}
              </span>
              <span className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full font-semibold">
                {property.location.city}, {property.location.state}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Generate Button */}
      {!content && !isGenerating && (
        <button
          onClick={handleGenerate}
          className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold py-6 px-8 rounded-xl hover:from-purple-700 hover:to-indigo-700 transition-all shadow-xl hover:shadow-2xl flex items-center justify-center gap-3 text-lg"
        >
          <Sparkles className="w-6 h-6" />
          🚀 Gerar Landing Page com IA Groq
        </button>
      )}

      {/* Error */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-6">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="font-bold text-red-900 mb-1">Erro na Geração</h4>
              <p className="text-red-700 text-sm">{error}</p>
              <p className="text-red-600 text-xs mt-2">
                💡 Verifique se a chave Groq está configurada em Super Admin → API Keys
              </p>
              <button
                onClick={handleGenerate}
                className="mt-3 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 font-semibold text-sm"
              >
                Tentar Novamente
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Loading State */}
      {isGenerating && (
        <div className="bg-white rounded-xl shadow-sm border p-8">
          <div className="text-center space-y-6">
            <div className="relative w-24 h-24 mx-auto">
              <Loader2 className="w-24 h-24 text-purple-600 animate-spin" />
              <Sparkles className="w-12 h-12 text-indigo-600 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-pulse" />
            </div>
            
            <div>
              <h3 className="text-2xl font-black text-slate-800 mb-2">
                IA Groq Trabalhando...
              </h3>
              <p className="text-slate-600">{currentStep}</p>
            </div>

            {/* Progress Bar */}
            <div className="max-w-md mx-auto">
              <div className="h-3 bg-slate-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-purple-600 to-indigo-600 transition-all duration-500 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="text-sm font-bold text-purple-600 mt-2">{progress}%</div>
            </div>

            <div className="text-xs text-slate-500">
              ⚡ Velocidade Groq: até 750 tokens/segundo
            </div>
          </div>
        </div>
      )}

      {/* Generated Content */}
      {content && !isGenerating && (
        <div className="space-y-6">
          {/* Hero Section */}
          <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
            <div className="bg-gradient-to-r from-purple-50 to-indigo-50 px-6 py-4 border-b flex items-center justify-between">
              <h3 className="font-bold text-slate-800 flex items-center gap-2">
                🎯 Hero Section
              </h3>
              <button
                onClick={() => handleRegenerate('hero')}
                disabled={regeneratingSection === 'hero'}
                className="px-3 py-1 bg-white border rounded-lg hover:bg-slate-50 text-sm font-semibold flex items-center gap-2 disabled:opacity-50"
              >
                {regeneratingSection === 'hero' ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <RefreshCw className="w-4 h-4" />
                )}
                Regerar
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-500 uppercase">Headline</label>
                <p className="text-2xl font-black text-slate-800 mt-1">{content.hero.headline}</p>
              </div>
              <div>
                <label className="text-xs font-bold text-slate-500 uppercase">Subheadline</label>
                <p className="text-lg text-slate-600 mt-1">{content.hero.subheadline}</p>
              </div>
              <div>
                <label className="text-xs font-bold text-slate-500 uppercase">Call-to-Action</label>
                <button className="mt-2 px-6 py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white font-bold rounded-lg">
                  {content.hero.cta}
                </button>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 px-6 py-4 border-b flex items-center justify-between">
              <h3 className="font-bold text-slate-800 flex items-center gap-2">
                📝 Descrição
              </h3>
              <button
                onClick={() => handleRegenerate('description')}
                disabled={regeneratingSection === 'description'}
                className="px-3 py-1 bg-white border rounded-lg hover:bg-slate-50 text-sm font-semibold flex items-center gap-2 disabled:opacity-50"
              >
                {regeneratingSection === 'description' ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <RefreshCw className="w-4 h-4" />
                )}
                Regerar
              </button>
            </div>
            <div className="p-6 space-y-3 text-slate-700">
              <p>{content.description.intro}</p>
              <p>{content.description.story}</p>
              <p>{content.description.conclusion}</p>
            </div>
          </div>

          {/* Features */}
          <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
            <div className="bg-gradient-to-r from-emerald-50 to-green-50 px-6 py-4 border-b flex items-center justify-between">
              <h3 className="font-bold text-slate-800 flex items-center gap-2">
                ✨ Destaques
              </h3>
              <button
                onClick={() => handleRegenerate('features')}
                disabled={regeneratingSection === 'features'}
                className="px-3 py-1 bg-white border rounded-lg hover:bg-slate-50 text-sm font-semibold flex items-center gap-2 disabled:opacity-50"
              >
                {regeneratingSection === 'features' ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <RefreshCw className="w-4 h-4" />
                )}
                Regerar
              </button>
            </div>
            <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {content.features.map((feature, index) => (
                <div key={index} className="p-4 bg-slate-50 rounded-lg">
                  <div className="text-3xl mb-2">{feature.icon}</div>
                  <h4 className="font-bold text-slate-800 mb-1">{feature.title}</h4>
                  <p className="text-sm text-slate-600">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* SEO */}
          <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
            <div className="bg-gradient-to-r from-amber-50 to-orange-50 px-6 py-4 border-b flex items-center justify-between">
              <h3 className="font-bold text-slate-800 flex items-center gap-2">
                🔍 SEO
              </h3>
              <button
                onClick={() => handleRegenerate('seo')}
                disabled={regeneratingSection === 'seo'}
                className="px-3 py-1 bg-white border rounded-lg hover:bg-slate-50 text-sm font-semibold flex items-center gap-2 disabled:opacity-50"
              >
                {regeneratingSection === 'seo' ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <RefreshCw className="w-4 h-4" />
                )}
                Regerar
              </button>
            </div>
            <div className="p-6 space-y-3">
              <div>
                <label className="text-xs font-bold text-slate-500 uppercase">Title Tag</label>
                <p className="text-slate-800 mt-1 font-mono text-sm">{content.seo.title}</p>
              </div>
              <div>
                <label className="text-xs font-bold text-slate-500 uppercase">Meta Description</label>
                <p className="text-slate-600 mt-1 text-sm">{content.seo.description}</p>
              </div>
              <div>
                <label className="text-xs font-bold text-slate-500 uppercase">Keywords</label>
                <div className="flex flex-wrap gap-2 mt-2">
                  {content.seo.keywords.map((keyword, index) => (
                    <span key={index} className="px-2 py-1 bg-amber-100 text-amber-700 rounded text-xs font-semibold">
                      {keyword}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4">
            <button
              onClick={onBack}
              className="flex-1 px-6 py-4 bg-slate-200 text-slate-700 font-bold rounded-xl hover:bg-slate-300 transition-colors"
            >
              ← Escolher Outro Imóvel
            </button>
            <button
              onClick={handleUseContent}
              className="flex-1 px-6 py-4 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white font-bold rounded-xl hover:from-emerald-600 hover:to-emerald-700 transition-all shadow-lg flex items-center justify-center gap-2"
            >
              <Check className="w-5 h-5" />
              Usar Este Conteúdo →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
