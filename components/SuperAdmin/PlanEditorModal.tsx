import React, { useState, useEffect } from 'react';
import { X, Save, Check, Info, AlertCircle, Loader2 } from 'lucide-react';
import { SubscriptionPlan, PlanFormData, FeatureDefinition, FeatureCategory } from '../../types';
import { getFeatureDefinitions, getFeatureCategories, createPlan, updatePlan } from '../../services/planService';

interface PlanEditorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  plan?: SubscriptionPlan | null; // If provided, we are editing
}

export const PlanEditorModal: React.FC<PlanEditorModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
  plan
}) => {
  const [activeTab, setActiveTab] = useState<'basic' | 'limits' | 'features'>('basic');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [categories, setCategories] = useState<FeatureCategory[]>([]);
  const [definitions, setDefinitions] = useState<FeatureDefinition[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [formData, setFormData] = useState<PlanFormData>({
    name: '',
    slug: '',
    description: '',
    price_monthly: 0,
    price_yearly: 0,
    currency: 'BRL',
    trial_days: 14,
    is_featured: false,
    features: {}
  });

  useEffect(() => {
    if (isOpen) {
      loadFeatures();
      if (plan) {
        // Prepare initial data for editing
        const featureValues: Record<string, any> = {};
        plan.features?.forEach(f => {
          featureValues[f.feature_key] = f.limit_value;
        });

        setFormData({
          name: plan.name,
          slug: plan.slug,
          description: plan.description || '',
          price_monthly: plan.price_monthly,
          price_yearly: plan.price_yearly || 0,
          currency: plan.currency,
          trial_days: plan.trial_days,
          is_featured: plan.is_featured,
          features: featureValues
        });
      } else {
        // Reset for new plan
        setFormData({
          name: '',
          slug: '',
          description: '',
          price_monthly: 0,
          price_yearly: 0,
          currency: 'BRL',
          trial_days: 14,
          is_featured: false,
          features: {}
        });
      }
      setActiveTab('basic');
      setErrors({});
    }
  }, [isOpen, plan]);

  const loadFeatures = async () => {
    try {
      const [cats, defs] = await Promise.all([
        getFeatureCategories(),
        getFeatureDefinitions()
      ]);
      setCategories(cats);
      setDefinitions(defs);
    } catch (error) {
      console.error('Error loading features for editor:', error);
    }
  };

  const handleInputChange = (field: keyof PlanFormData, value: any) => {
    setFormData(prev => {
      const newData = { ...prev, [field]: value };
      
      // Auto-generate slug from name if creating new
      if (field === 'name' && !plan) {
        newData.slug = value
          .toLowerCase()
          .normalize('NFD')
          .replace(/[\u0300-\u036f]/g, '')
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/(^-|-$)/g, '');
      }
      
      return newData;
    });

    if (errors[field]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  const handleFeatureChange = (key: string, type: 'BOOLEAN' | 'NUMBER' | 'UNLIMITED', value: any) => {
    setFormData(prev => {
      const newFeatures = { ...prev.features };
      
      if (type === 'BOOLEAN') {
        newFeatures[key] = { enabled: value };
      } else if (type === 'NUMBER') {
        newFeatures[key] = { max: parseInt(value) || 0 };
      } else if (type === 'UNLIMITED') {
        newFeatures[key] = { unlimited: true };
      }
      
      return { ...prev, features: newFeatures };
    });
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name) newErrors.name = 'Nome é obrigatório';
    if (!formData.slug) newErrors.slug = 'Slug é obrigatório';
    if (formData.price_monthly < 0) newErrors.price_monthly = 'Preço não pode ser negativo';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    
    setIsSubmitting(true);
    try {
      if (plan) {
        await updatePlan(plan.id, formData);
      } else {
        await createPlan(formData);
      }
      onSuccess();
      onClose();
    } catch (error: any) {
      alert(error.message || 'Erro ao salvar plano');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  const categoriesByType = {
    limits: categories.find(c => c.slug === 'limits'),
    others: categories.filter(c => c.slug !== 'limits')
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white w-full max-w-4xl max-h-[90vh] rounded-3xl shadow-2xl overflow-hidden flex flex-col relative">
        
        {/* Header */}
        <div className="bg-slate-900 p-6 flex justify-between items-center shrink-0">
          <div>
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              {plan ? '📝 Editar Plano' : '✨ Novo Plano'}
            </h3>
            <p className="text-slate-400 text-sm">Configure os detalhes e limites do plano</p>
          </div>
          <button 
            onClick={onClose}
            className="text-slate-400 hover:text-white transition-colors p-2 hover:bg-white/10 rounded-xl"
          >
            <X size={24} />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex bg-slate-50 border-b shrink-0 px-6 pt-2">
          {[
            { id: 'basic', label: 'Informações Básicas' },
            { id: 'limits', label: 'Limites Quantitativos' },
            { id: 'features', label: 'Funcionalidades' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-6 py-4 text-sm font-bold transition-all relative ${
                activeTab === tab.id 
                  ? 'text-blue-600' 
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              {tab.label}
              {activeTab === tab.id && (
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-blue-600 rounded-t-full" />
              )}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-8">
          
          {/* Basic Info Tab */}
          {activeTab === 'basic' && (
            <div className="space-y-6 max-w-2xl">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Nome do Plano</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    className={`w-full px-4 py-3 rounded-xl border ${errors.name ? 'border-red-500 bg-red-50' : 'border-slate-200'} focus:ring-2 focus:ring-blue-500 outline-none`}
                    placeholder="Ex: Rural Premium"
                  />
                  {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Slug (URL)</label>
                  <input
                    type="text"
                    value={formData.slug}
                    onChange={(e) => handleInputChange('slug', e.target.value)}
                    className={`w-full px-4 py-3 rounded-xl border ${errors.slug ? 'border-red-500 bg-red-50' : 'border-slate-200'} focus:ring-2 focus:ring-blue-500 outline-none`}
                    placeholder="rural-premium"
                  />
                  {errors.slug && <p className="text-red-500 text-xs mt-1">{errors.slug}</p>}
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Descrição</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none h-24 resize-none"
                  placeholder="Descreva as vantagens deste plano..."
                />
              </div>

              <div className="grid grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Preço Mensal (R$)</label>
                  <input
                    type="number"
                    value={formData.price_monthly}
                    onChange={(e) => handleInputChange('price_monthly', parseFloat(e.target.value))}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Preço Anual (R$)</label>
                  <input
                    type="number"
                    value={formData.price_yearly}
                    onChange={(e) => handleInputChange('price_yearly', parseFloat(e.target.value))}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none"
                    placeholder="Opcional"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Trial (Dias)</label>
                  <input
                    type="number"
                    value={formData.trial_days}
                    onChange={(e) => handleInputChange('trial_days', parseInt(e.target.value))}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 bg-blue-50 rounded-2xl border border-blue-100">
                <input
                  type="checkbox"
                  id="is_featured"
                  checked={formData.is_featured}
                  onChange={(e) => handleInputChange('is_featured', e.target.checked)}
                  className="w-5 h-5 rounded text-blue-600 focus:ring-blue-500"
                />
                <label htmlFor="is_featured" className="text-sm font-bold text-blue-900 cursor-pointer">
                  Destacar este plano (Exibir como "Mais Escolhido")
                </label>
              </div>
            </div>
          )}

          {/* Limits Tab */}
          {activeTab === 'limits' && (
            <div className="grid grid-cols-2 gap-x-12 gap-y-8">
              {definitions
                .filter(def => def.limit_type === 'NUMBER')
                .map(def => {
                  const currentValue = formData.features[def.key];
                  const isUnlimited = currentValue?.unlimited === true;
                  
                  return (
                    <div key={def.key} className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <p className="font-bold text-slate-800 text-sm">{def.name}</p>
                          <p className="text-[10px] text-slate-500">{def.description}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleFeatureChange(def.key, isUnlimited ? 'NUMBER' : 'UNLIMITED', isUnlimited ? 0 : true)}
                            className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase transition-all ${
                              isUnlimited ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-600 hover:bg-slate-300'
                            }`}
                          >
                            Ilimitado
                          </button>
                        </div>
                      </div>
                      
                      {!isUnlimited && (
                        <input
                          type="number"
                          value={currentValue?.max || 0}
                          onChange={(e) => handleFeatureChange(def.key, 'NUMBER', e.target.value)}
                          className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none font-bold"
                        />
                      )}
                    </div>
                  );
                })}
            </div>
          )}

          {/* Features Tab */}
          {activeTab === 'features' && (
            <div className="space-y-8">
              {categories
                .filter(c => c.slug !== 'limits')
                .map(cat => {
                  const catFeatures = definitions.filter(d => d.category_id === cat.id && d.limit_type === 'BOOLEAN');
                  if (catFeatures.length === 0) return null;

                  return (
                    <div key={cat.id}>
                      <h4 className="flex items-center gap-2 font-bold text-slate-900 mb-4 border-b pb-2">
                        <span>{cat.icon}</span> {cat.name}
                      </h4>
                      <div className="grid grid-cols-2 gap-4">
                        {catFeatures.map(def => {
                          const isEnabled = formData.features[def.key]?.enabled === true;
                          
                          return (
                            <button
                              key={def.key}
                              onClick={() => handleFeatureChange(def.key, 'BOOLEAN', !isEnabled)}
                              className={`flex items-start gap-3 p-4 rounded-2xl border transition-all text-left group ${
                                isEnabled 
                                  ? 'bg-blue-50 border-blue-200 shadow-sm' 
                                  : 'bg-white border-slate-100 hover:border-slate-200'
                              }`}
                            >
                              <div className={`mt-0.5 w-5 h-5 shrink-0 rounded border flex items-center justify-center transition-all ${
                                isEnabled ? 'bg-blue-600 border-blue-600 text-white' : 'border-slate-300 bg-white group-hover:border-slate-400'
                              }`}>
                                {isEnabled && <Check size={14} strokeWidth={4} />}
                              </div>
                              <div>
                                <p className={`text-sm font-bold ${isEnabled ? 'text-blue-900' : 'text-slate-700'}`}>
                                  {def.name}
                                </p>
                                <p className="text-[10px] text-slate-500 line-clamp-1">
                                  {def.description}
                                </p>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-6 bg-slate-50 border-t flex justify-between items-center shrink-0">
          <div className="text-xs text-slate-500 flex items-center gap-2">
            <Info size={14} className="text-blue-500" />
            Alterações salvam imediatamente os novos limites para o plano.
          </div>
          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="px-6 py-2 rounded-xl font-bold text-slate-600 hover:bg-slate-200 transition-colors"
            >
              Cancelar
            </button>
            <button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="bg-blue-600 text-white px-8 py-2 rounded-xl font-bold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/30 flex items-center gap-2 disabled:opacity-50"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="animate-spin" size={18} />
                  Salvando...
                </>
              ) : (
                <>
                  <Save size={18} />
                  Salvar Plano
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
