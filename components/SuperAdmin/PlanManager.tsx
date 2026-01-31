import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Copy, Trash2, Power, PowerOff, Users, Loader2 } from 'lucide-react';
import { SubscriptionPlan } from '../../types';
import { getPlans, activatePlan, deactivatePlan, deletePlan, duplicatePlan, getTenantCountByPlan } from '../../services/planService';
import { PlanEditorModal } from './PlanEditorModal';

export const PlanManager: React.FC = () => {
  const [plans, setPlans] = useState<SubscriptionPlan[]>([]);
  const [tenantCounts, setTenantCounts] = useState<Record<string, number>>({});
  const [isLoading, setIsLoading] = useState(true);
  const [showInactive, setShowInactive] = useState(false);
  
  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPlan, setEditingPlan] = useState<SubscriptionPlan | null>(null);

  useEffect(() => {
    loadPlans();
    loadTenantCounts();
  }, [showInactive]);

  const loadPlans = async () => {
    setIsLoading(true);
    try {
      const data = await getPlans(showInactive);
      setPlans(data);
    } catch (error) {
      console.error('Error loading plans:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const loadTenantCounts = async () => {
    try {
      const counts = await getTenantCountByPlan();
      setTenantCounts(counts);
    } catch (error) {
      console.error('Error loading tenant counts:', error);
    }
  };

  const handleToggleActive = async (plan: SubscriptionPlan) => {
    try {
      if (plan.is_active) {
        await deactivatePlan(plan.id);
      } else {
        await activatePlan(plan.id);
      }
      loadPlans();
    } catch (error: any) {
      alert(error.message || 'Erro ao alterar status do plano');
    }
  };

  const handleDelete = async (plan: SubscriptionPlan) => {
    const tenantCount = tenantCounts[plan.id] || 0;
    
    if (tenantCount > 0) {
      alert(`Não é possível excluir este plano pois ${tenantCount} imobiliária(s) estão usando-o.`);
      return;
    }

    if (!confirm(`Tem certeza que deseja excluir o plano "${plan.name}"?`)) {
      return;
    }

    try {
      await deletePlan(plan.id);
      loadPlans();
    } catch (error: any) {
      alert(error.message || 'Erro ao excluir plano');
    }
  };

  const handleDuplicate = async (plan: SubscriptionPlan) => {
    const newName = prompt('Nome do novo plano:', `${plan.name} (Cópia)`);
    if (!newName) return;

    const newSlug = prompt('Slug do novo plano:', `${plan.slug}-copy`);
    if (!newSlug) return;

    try {
      await duplicatePlan(plan.id, newName, newSlug);
      loadPlans();
    } catch (error: any) {
      alert(error.message || 'Erro ao duplicar plano');
    }
  };

  const handleEdit = (plan: SubscriptionPlan) => {
    setEditingPlan(plan);
    setIsModalOpen(true);
  };

  const handleCreate = () => {
    setEditingPlan(null);
    setIsModalOpen(true);
  };

  const handleModalSuccess = () => {
    loadPlans();
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(price);
  };

  const getFeatureCount = (plan: SubscriptionPlan) => {
    if (!plan.features) return 0;
    return plan.features.filter(f => f.limit_value?.enabled === true).length;
  };

  const getLimitValue = (plan: SubscriptionPlan, key: string) => {
    const feature = plan.features?.find(f => f.feature_key === key);
    if (!feature) return 'N/A';
    
    if (feature.limit_value?.unlimited) return '∞';
    if (feature.limit_value?.max !== undefined) return feature.limit_value.max;
    if (feature.limit_value?.enabled !== undefined) return feature.limit_value.enabled ? '✓' : '✗';
    
    return 'N/A';
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-xl font-bold text-slate-800">Planos & Assinaturas</h3>
          <p className="text-sm text-slate-500 mt-1">Gerencie os planos disponíveis para as imobiliárias</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => setShowInactive(!showInactive)}
            className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors ${
              showInactive
                ? 'bg-slate-200 text-slate-700'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {showInactive ? 'Mostrar Ativos' : 'Mostrar Todos'}
          </button>
          <button 
            onClick={handleCreate}
            className="bg-primary text-white px-4 py-2 rounded-lg font-bold text-sm hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/30 flex items-center gap-2"
          >
            <Plus size={18} />
            Criar Novo Plano
          </button>
        </div>
      </div>

      {/* Loading State */}
      {isLoading && (
        <div className="flex flex-col items-center justify-center py-24 text-slate-400">
          <Loader2 className="animate-spin mb-4" size={32} />
          <p>Carregando planos...</p>
        </div>
      )}

      {/* Plans Grid */}
      {!isLoading && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {plans.map(plan => {
            const tenantCount = tenantCounts[plan.id] || 0;
            const yearlyDiscount = plan.price_yearly 
              ? Math.round((1 - (plan.price_yearly / 12) / plan.price_monthly) * 100)
              : 0;

            return (
              <div
                key={plan.id}
                className={`bg-white p-6 rounded-2xl shadow-sm border-2 transition-all relative group ${
                  plan.is_featured
                    ? 'border-blue-500 shadow-lg shadow-blue-500/20'
                    : plan.is_active
                    ? 'border-slate-100 hover:shadow-lg hover:border-slate-200'
                    : 'border-slate-100 opacity-60'
                }`}
              >
                {/* Featured Badge */}
                {plan.is_featured && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-4 py-1 rounded-full text-xs font-bold shadow-lg">
                      ⭐ DESTAQUE
                    </span>
                  </div>
                )}

                {/* Status Indicator */}
                <div className="absolute top-4 right-4 flex items-center gap-2" title={plan.is_active ? 'Ativo' : 'Inativo'}>
                  {plan.is_active ? (
                    <Power className="text-green-500" size={18} />
                  ) : (
                    <PowerOff className="text-red-500" size={18} />
                  )}
                </div>

                {/* Plan Name */}
                <h4 className="font-bold text-lg text-slate-800 mb-1">{plan.name}</h4>
                {plan.description && (
                  <p className="text-xs text-slate-500 mb-4 line-clamp-2">{plan.description}</p>
                )}

                {/* Pricing */}
                <div className="mb-6">
                  <div className="flex items-baseline gap-1">
                    <span className="text-sm font-medium text-slate-500">R$</span>
                    <span className="text-3xl font-black text-slate-900">
                      {plan.price_monthly.toFixed(2).replace('.', ',')}
                    </span>
                    <span className="text-sm font-medium text-slate-500">/mês</span>
                  </div>
                  {plan.price_yearly && yearlyDiscount > 0 && (
                    <p className="text-xs text-green-600 font-medium mt-1">
                      {yearlyDiscount}% de desconto no plano anual
                    </p>
                  )}
                  {plan.trial_days > 0 && (
                    <p className="text-xs text-blue-600 font-medium mt-1">
                      {plan.trial_days} dias de teste grátis
                    </p>
                  )}
                </div>

                {/* Key Limits */}
                <div className="space-y-2 mb-6">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-600">👥 Usuários</span>
                    <span className="font-bold text-slate-800">{getLimitValue(plan, 'max_users')}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-600">🏠 Imóveis</span>
                    <span className="font-bold text-slate-800">{getLimitValue(plan, 'max_properties')}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-600">💬 WhatsApp</span>
                    <span className="font-bold text-slate-800">{getLimitValue(plan, 'max_whatsapp_instances')}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-600">🤖 Agentes IA</span>
                    <span className="font-bold text-slate-800">{getLimitValue(plan, 'max_ai_agents')}</span>
                  </div>
                </div>

                {/* Feature Count */}
                <div className="mb-4 pb-4 border-b border-slate-100">
                  <p className="text-xs text-slate-500">
                    <span className="font-bold text-slate-700">{getFeatureCount(plan)}</span> funcionalidades habilitadas
                  </p>
                </div>

                {/* Tenant Count */}
                {tenantCount > 0 && (
                  <div className="mb-4 flex items-center gap-2 text-xs text-slate-600 bg-slate-50 px-3 py-2 rounded-lg">
                    <Users size={14} />
                    <span>
                      <strong>{tenantCount}</strong> {tenantCount === 1 ? 'imobiliária' : 'imobiliárias'}
                    </span>
                  </div>
                )}

                {/* Actions */}
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => handleToggleActive(plan)}
                    className={`flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-bold transition-colors ${
                      plan.is_active
                        ? 'bg-amber-50 text-amber-600 hover:bg-amber-100'
                        : 'bg-green-50 text-green-600 hover:bg-green-100'
                    }`}
                  >
                    {plan.is_active ? (
                      <>
                        <PowerOff size={14} />
                        Desativar
                      </>
                    ) : (
                      <>
                        <Power size={14} />
                        Ativar
                      </>
                    )}
                  </button>
                  <button
                    onClick={() => handleEdit(plan)}
                    className="flex items-center justify-center gap-2 bg-slate-50 text-slate-600 py-2 rounded-lg text-xs font-bold hover:bg-slate-100"
                  >
                    <Edit2 size={14} />
                    Editar
                  </button>
                  <button
                    onClick={() => handleDuplicate(plan)}
                    className="flex items-center justify-center gap-2 bg-blue-50 text-blue-600 py-2 rounded-lg text-xs font-bold hover:bg-blue-100"
                  >
                    <Copy size={14} />
                    Duplicar
                  </button>
                  <button
                    onClick={() => handleDelete(plan)}
                    disabled={tenantCount > 0}
                    className={`flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-bold transition-colors ${
                      tenantCount > 0
                        ? 'bg-slate-50 text-slate-400 cursor-not-allowed'
                        : 'bg-red-50 text-red-600 hover:bg-red-100'
                    }`}
                  >
                    <Trash2 size={14} />
                    Excluir
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Empty State */}
      {!isLoading && plans.length === 0 && (
        <div className="text-center py-12">
          <p className="text-slate-400 mb-4">
            {showInactive ? 'Nenhum plano encontrado' : 'Nenhum plano ativo encontrado'}
          </p>
          <button 
            onClick={handleCreate}
            className="bg-primary text-white px-6 py-3 rounded-lg font-bold text-sm hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/30"
          >
            + Criar Primeiro Plano
          </button>
        </div>
      )}

      {/* Plan Editor Modal */}
      <PlanEditorModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSuccess={handleModalSuccess}
        plan={editingPlan}
      />
    </div>
  );
};
