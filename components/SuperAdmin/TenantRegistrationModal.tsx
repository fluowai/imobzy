import React, { useState, useEffect } from 'react';
import { X, Building2, Globe, MapPin, CreditCard, Upload, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { TenantFormData, TenantAddress } from '../../types';
import { createTenant, validateCNPJorCPF, validateSubdomain, checkSubdomainAvailability } from '../../services/tenantService';

interface TenantRegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

const BRAZILIAN_STATES = [
  'AC', 'AL', 'AP', 'AM', 'BA', 'CE', 'DF', 'ES', 'GO', 'MA', 'MT', 'MS', 'MG',
  'PA', 'PB', 'PR', 'PE', 'PI', 'RJ', 'RN', 'RS', 'RO', 'RR', 'SC', 'SP', 'SE', 'TO'
];

export const TenantRegistrationModal: React.FC<TenantRegistrationModalProps> = ({ isOpen, onClose, onSuccess }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [logoPreview, setLogoPreview] = useState<string | null>(null);
  const [subdomainChecking, setSubdomainChecking] = useState(false);
  const [subdomainAvailable, setSubdomainAvailable] = useState<boolean | null>(null);

  const [formData, setFormData] = useState<TenantFormData>({
    name: '',
    cnpj_cpf: '',
    subdomain: '',
    address: {
      cep: '',
      street: '',
      number: '',
      complement: '',
      neighborhood: '',
      city: '',
      state: 'SP',
    },
    plan: 'START',
    profile: 'TRADITIONAL',
  });

  // Reset form when modal closes
  useEffect(() => {
    if (!isOpen) {
      setCurrentStep(1);
      setFormData({
        name: '',
        cnpj_cpf: '',
        subdomain: '',
        address: {
          cep: '',
          street: '',
          number: '',
          complement: '',
          neighborhood: '',
          city: '',
          state: 'SP',
        },
        plan: 'START',
        profile: 'TRADITIONAL',
      });
      setErrors({});
      setLogoPreview(null);
      setSubdomainAvailable(null);
    }
  }, [isOpen]);

  // Format CNPJ/CPF as user types
  const formatCNPJorCPF = (value: string) => {
    const cleaned = value.replace(/\D/g, '');
    
    if (cleaned.length <= 11) {
      // CPF: 123.456.789-09
      return cleaned
        .replace(/(\d{3})(\d)/, '$1.$2')
        .replace(/(\d{3})(\d)/, '$1.$2')
        .replace(/(\d{3})(\d{1,2})$/, '$1-$2');
    } else {
      // CNPJ: 12.345.678/0001-90
      return cleaned
        .replace(/(\d{2})(\d)/, '$1.$2')
        .replace(/(\d{3})(\d)/, '$1.$2')
        .replace(/(\d{3})(\d)/, '$1/$2')
        .replace(/(\d{4})(\d{1,2})$/, '$1-$2');
    }
  };

  // Format CEP as user types
  const formatCEP = (value: string) => {
    const cleaned = value.replace(/\D/g, '');
    return cleaned.replace(/(\d{5})(\d{1,3})/, '$1-$2');
  };

  // Fetch address from ViaCEP API
  const fetchAddressFromCEP = async (cep: string) => {
    const cleanedCEP = cep.replace(/\D/g, '');
    if (cleanedCEP.length !== 8) return;

    try {
      const response = await fetch(`https://viacep.com.br/ws/${cleanedCEP}/json/`);
      const data = await response.json();

      if (!data.erro) {
        setFormData(prev => ({
          ...prev,
          address: {
            ...prev.address,
            street: data.logradouro || '',
            neighborhood: data.bairro || '',
            city: data.localidade || '',
            state: data.uf || 'SP',
          }
        }));
        setErrors(prev => ({ ...prev, 'address.cep': '' }));
      } else {
        setErrors(prev => ({ ...prev, 'address.cep': 'CEP não encontrado' }));
      }
    } catch (error) {
      console.error('Error fetching CEP:', error);
      setErrors(prev => ({ ...prev, 'address.cep': 'Erro ao buscar CEP' }));
    }
  };

  // Check subdomain availability with debounce
  useEffect(() => {
    if (formData.subdomain.length >= 3) {
      const timer = setTimeout(async () => {
        if (!validateSubdomain(formData.subdomain)) {
          setSubdomainAvailable(false);
          setErrors(prev => ({ ...prev, subdomain: 'Use apenas letras minúsculas, números e hífens' }));
          return;
        }

        setSubdomainChecking(true);
        try {
          const available = await checkSubdomainAvailability(formData.subdomain);
          setSubdomainAvailable(available);
          if (!available) {
            setErrors(prev => ({ ...prev, subdomain: 'Subdomínio já está em uso' }));
          } else {
            setErrors(prev => ({ ...prev, subdomain: '' }));
          }
        } catch (error) {
          console.error('Error checking subdomain:', error);
        } finally {
          setSubdomainChecking(false);
        }
      }, 500);

      return () => clearTimeout(timer);
    } else {
      setSubdomainAvailable(null);
    }
  }, [formData.subdomain]);

  // Handle logo file selection
  const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file size (max 2MB)
    if (file.size > 2 * 1024 * 1024) {
      setErrors(prev => ({ ...prev, logo: 'Logo deve ter no máximo 2MB' }));
      return;
    }

    // Validate file type
    const allowedTypes = ['image/png', 'image/jpeg', 'image/jpg', 'image/svg+xml'];
    if (!allowedTypes.includes(file.type)) {
      setErrors(prev => ({ ...prev, logo: 'Use PNG, JPG ou SVG' }));
      return;
    }

    setFormData(prev => ({ ...prev, logo: file }));
    setErrors(prev => ({ ...prev, logo: '' }));

    // Create preview
    const reader = new FileReader();
    reader.onloadend = () => {
      setLogoPreview(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  // Validate current step
  const validateStep = (step: number): boolean => {
    const newErrors: Record<string, string> = {};

    if (step === 1) {
      if (!formData.name.trim()) newErrors.name = 'Nome é obrigatório';
      if (!formData.cnpj_cpf.trim()) {
        newErrors.cnpj_cpf = 'CNPJ ou CPF é obrigatório';
      } else if (!validateCNPJorCPF(formData.cnpj_cpf)) {
        newErrors.cnpj_cpf = 'CNPJ ou CPF inválido';
      }
    }

    if (step === 2) {
      if (!formData.subdomain.trim()) {
        newErrors.subdomain = 'Subdomínio é obrigatório';
      } else if (!validateSubdomain(formData.subdomain)) {
        newErrors.subdomain = 'Formato de subdomínio inválido';
      } else if (subdomainAvailable === false) {
        newErrors.subdomain = 'Subdomínio já está em uso';
      }
    }

    if (step === 3) {
      if (!formData.address.cep.trim()) newErrors['address.cep'] = 'CEP é obrigatório';
      if (!formData.address.street.trim()) newErrors['address.street'] = 'Rua é obrigatória';
      if (!formData.address.number.trim()) newErrors['address.number'] = 'Número é obrigatório';
      if (!formData.address.neighborhood.trim()) newErrors['address.neighborhood'] = 'Bairro é obrigatório';
      if (!formData.address.city.trim()) newErrors['address.city'] = 'Cidade é obrigatória';
      if (!formData.address.state.trim()) newErrors['address.state'] = 'Estado é obrigatório';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle next step
  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => prev + 1);
    }
  };

  // Handle previous step
  const handlePrevious = () => {
    setCurrentStep(prev => prev - 1);
  };

  // Handle form submission
  const handleSubmit = async () => {
    if (!validateStep(4)) return;

    setIsSubmitting(true);
    try {
      await createTenant(formData);
      onSuccess();
      onClose();
    } catch (error: any) {
      setErrors({ submit: error.message || 'Erro ao criar imobiliária' });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn">
      <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden animate-slideUp">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-6 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-32 -mt-32" />
          <div className="relative z-10 flex justify-between items-start">
            <div>
              <h2 className="text-2xl font-black mb-1">Nova Imobiliária</h2>
              <p className="text-blue-100 text-sm">Passo {currentStep} de 4</p>
            </div>
            <button
              onClick={onClose}
              className="text-white/80 hover:text-white transition-colors"
              disabled={isSubmitting}
            >
              <X size={24} />
            </button>
          </div>
          
          {/* Progress bar */}
          <div className="mt-4 bg-blue-800/30 rounded-full h-2 overflow-hidden">
            <div
              className="bg-white h-full transition-all duration-300 rounded-full"
              style={{ width: `${(currentStep / 4) * 100}%` }}
            />
          </div>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-200px)]">
          {/* Step 1: Basic Information */}
          {currentStep === 1 && (
            <div className="space-y-4 animate-fadeIn">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                  <Building2 className="text-blue-600" size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-lg">Informações Básicas</h3>
                  <p className="text-sm text-slate-500">Dados principais da imobiliária</p>
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">
                  Nome da Imobiliária *
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  className={`w-full px-4 py-3 rounded-xl border-2 ${
                    errors.name ? 'border-red-300 bg-red-50' : 'border-slate-200'
                  } focus:border-blue-500 focus:outline-none transition-colors`}
                  placeholder="Ex: Imobiliária Terra Boa"
                />
                {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">
                  CNPJ ou CPF *
                </label>
                <input
                  type="text"
                  value={formData.cnpj_cpf}
                  onChange={(e) => setFormData(prev => ({ ...prev, cnpj_cpf: formatCNPJorCPF(e.target.value) }))}
                  className={`w-full px-4 py-3 rounded-xl border-2 ${
                    errors.cnpj_cpf ? 'border-red-300 bg-red-50' : 'border-slate-200'
                  } focus:border-blue-500 focus:outline-none transition-colors`}
                  placeholder="00.000.000/0000-00 ou 000.000.000-00"
                  maxLength={18}
                />
                {errors.cnpj_cpf && <p className="text-red-500 text-xs mt-1">{errors.cnpj_cpf}</p>}
              </div>
            </div>
          )}

          {/* Step 2: Domain Configuration */}
          {currentStep === 2 && (
            <div className="space-y-4 animate-fadeIn">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                  <Globe className="text-purple-600" size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-lg">Configuração de Domínio</h3>
                  <p className="text-sm text-slate-500">Defina o subdomínio da imobiliária</p>
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">
                  Subdomínio *
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={formData.subdomain}
                    onChange={(e) => setFormData(prev => ({ ...prev, subdomain: e.target.value.toLowerCase() }))}
                    className={`w-full px-4 py-3 rounded-xl border-2 ${
                      errors.subdomain ? 'border-red-300 bg-red-50' : 
                      subdomainAvailable === true ? 'border-green-300 bg-green-50' :
                      'border-slate-200'
                    } focus:border-blue-500 focus:outline-none transition-colors pr-10`}
                    placeholder="terraboa"
                  />
                  <div className="absolute right-3 top-1/2 -translate-y-1/2">
                    {subdomainChecking && <Loader2 className="text-slate-400 animate-spin" size={20} />}
                    {!subdomainChecking && subdomainAvailable === true && <CheckCircle2 className="text-green-500" size={20} />}
                    {!subdomainChecking && subdomainAvailable === false && <AlertCircle className="text-red-500" size={20} />}
                  </div>
                </div>
                <p className="text-xs text-slate-500 mt-1">
                  Seu domínio será: <span className="font-bold">{formData.subdomain || 'exemplo'}.imobzy.com</span>
                </p>
                {errors.subdomain && <p className="text-red-500 text-xs mt-1">{errors.subdomain}</p>}
              </div>
            </div>
          )}

          {/* Step 3: Address */}
          {currentStep === 3 && (
            <div className="space-y-4 animate-fadeIn">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                  <MapPin className="text-green-600" size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-lg">Endereço</h3>
                  <p className="text-sm text-slate-500">Localização da imobiliária</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">CEP *</label>
                  <input
                    type="text"
                    value={formData.address.cep}
                    onChange={(e) => {
                      const formatted = formatCEP(e.target.value);
                      setFormData(prev => ({ ...prev, address: { ...prev.address, cep: formatted } }));
                    }}
                    onBlur={() => fetchAddressFromCEP(formData.address.cep)}
                    className={`w-full px-4 py-3 rounded-xl border-2 ${
                      errors['address.cep'] ? 'border-red-300 bg-red-50' : 'border-slate-200'
                    } focus:border-blue-500 focus:outline-none transition-colors`}
                    placeholder="00000-000"
                    maxLength={9}
                  />
                  {errors['address.cep'] && <p className="text-red-500 text-xs mt-1">{errors['address.cep']}</p>}
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Estado *</label>
                  <select
                    value={formData.address.state}
                    onChange={(e) => setFormData(prev => ({ ...prev, address: { ...prev.address, state: e.target.value } }))}
                    className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-blue-500 focus:outline-none transition-colors"
                  >
                    {BRAZILIAN_STATES.map(state => (
                      <option key={state} value={state}>{state}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Rua/Logradouro *</label>
                <input
                  type="text"
                  value={formData.address.street}
                  onChange={(e) => setFormData(prev => ({ ...prev, address: { ...prev.address, street: e.target.value } }))}
                  className={`w-full px-4 py-3 rounded-xl border-2 ${
                    errors['address.street'] ? 'border-red-300 bg-red-50' : 'border-slate-200'
                  } focus:border-blue-500 focus:outline-none transition-colors`}
                  placeholder="Av. Paulista"
                />
                {errors['address.street'] && <p className="text-red-500 text-xs mt-1">{errors['address.street']}</p>}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Número *</label>
                  <input
                    type="text"
                    value={formData.address.number}
                    onChange={(e) => setFormData(prev => ({ ...prev, address: { ...prev.address, number: e.target.value } }))}
                    className={`w-full px-4 py-3 rounded-xl border-2 ${
                      errors['address.number'] ? 'border-red-300 bg-red-50' : 'border-slate-200'
                    } focus:border-blue-500 focus:outline-none transition-colors`}
                    placeholder="1000"
                  />
                  {errors['address.number'] && <p className="text-red-500 text-xs mt-1">{errors['address.number']}</p>}
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Complemento</label>
                  <input
                    type="text"
                    value={formData.address.complement}
                    onChange={(e) => setFormData(prev => ({ ...prev, address: { ...prev.address, complement: e.target.value } }))}
                    className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-blue-500 focus:outline-none transition-colors"
                    placeholder="Sala 101"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Bairro *</label>
                  <input
                    type="text"
                    value={formData.address.neighborhood}
                    onChange={(e) => setFormData(prev => ({ ...prev, address: { ...prev.address, neighborhood: e.target.value } }))}
                    className={`w-full px-4 py-3 rounded-xl border-2 ${
                      errors['address.neighborhood'] ? 'border-red-300 bg-red-50' : 'border-slate-200'
                    } focus:border-blue-500 focus:outline-none transition-colors`}
                    placeholder="Bela Vista"
                  />
                  {errors['address.neighborhood'] && <p className="text-red-500 text-xs mt-1">{errors['address.neighborhood']}</p>}
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Cidade *</label>
                  <input
                    type="text"
                    value={formData.address.city}
                    onChange={(e) => setFormData(prev => ({ ...prev, address: { ...prev.address, city: e.target.value } }))}
                    className={`w-full px-4 py-3 rounded-xl border-2 ${
                      errors['address.city'] ? 'border-red-300 bg-red-50' : 'border-slate-200'
                    } focus:border-blue-500 focus:outline-none transition-colors`}
                    placeholder="São Paulo"
                  />
                  {errors['address.city'] && <p className="text-red-500 text-xs mt-1">{errors['address.city']}</p>}
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Plan & Logo */}
          {currentStep === 4 && (
            <div className="space-y-6 animate-fadeIn">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center">
                  <CreditCard className="text-amber-600" size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-lg">Plano e Personalização</h3>
                  <p className="text-sm text-slate-500">Escolha o plano e faça upload do logo</p>
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-3">Plano *</label>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { value: 'START', label: 'Start', desc: '3 usuários, 50 imóveis', color: 'blue' },
                    { value: 'PRO', label: 'Pro', desc: '10 usuários, 200 imóveis', color: 'purple' },
                    { value: 'ENTERPRISE', label: 'Enterprise', desc: 'Ilimitado', color: 'amber' },
                  ].map(plan => (
                    <button
                      key={plan.value}
                      type="button"
                      onClick={() => setFormData(prev => ({ ...prev, plan: plan.value as any }))}
                      className={`p-4 rounded-xl border-2 transition-all ${
                        formData.plan === plan.value
                          ? `border-${plan.color}-500 bg-${plan.color}-50`
                          : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <p className="font-bold text-sm">{plan.label}</p>
                      <p className="text-xs text-slate-500 mt-1">{plan.desc}</p>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-3">Perfil *</label>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { value: 'TRADITIONAL', label: 'Tradicional', desc: 'Imóveis urbanos' },
                    { value: 'RURAL', label: 'Rural', desc: 'Fazendas e sítios' },
                  ].map(profile => (
                    <button
                      key={profile.value}
                      type="button"
                      onClick={() => setFormData(prev => ({ ...prev, profile: profile.value as any }))}
                      className={`p-4 rounded-xl border-2 transition-all ${
                        formData.profile === profile.value
                          ? 'border-green-500 bg-green-50'
                          : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <p className="font-bold text-sm">{profile.label}</p>
                      <p className="text-xs text-slate-500 mt-1">{profile.desc}</p>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-3">Logo (opcional)</label>
                <div className="border-2 border-dashed border-slate-300 rounded-xl p-6 text-center hover:border-blue-400 transition-colors">
                  {logoPreview ? (
                    <div className="space-y-3">
                      <img src={logoPreview} alt="Logo preview" className="max-h-32 mx-auto rounded-lg" />
                      <button
                        type="button"
                        onClick={() => {
                          setLogoPreview(null);
                          setFormData(prev => ({ ...prev, logo: undefined }));
                        }}
                        className="text-sm text-red-600 hover:underline"
                      >
                        Remover logo
                      </button>
                    </div>
                  ) : (
                    <label className="cursor-pointer">
                      <Upload className="mx-auto text-slate-400 mb-2" size={32} />
                      <p className="text-sm font-medium text-slate-600">Clique para fazer upload</p>
                      <p className="text-xs text-slate-400 mt-1">PNG, JPG ou SVG (máx. 2MB)</p>
                      <input
                        type="file"
                        accept="image/png,image/jpeg,image/jpg,image/svg+xml"
                        onChange={handleLogoChange}
                        className="hidden"
                      />
                    </label>
                  )}
                </div>
                {errors.logo && <p className="text-red-500 text-xs mt-1">{errors.logo}</p>}
              </div>

              {errors.submit && (
                <div className="bg-red-50 border border-red-200 rounded-xl p-4">
                  <p className="text-red-600 text-sm">{errors.submit}</p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="border-t p-6 bg-slate-50 flex justify-between">
          <button
            onClick={currentStep === 1 ? onClose : handlePrevious}
            disabled={isSubmitting}
            className="px-6 py-3 rounded-xl font-bold text-slate-600 hover:bg-slate-200 transition-colors disabled:opacity-50"
          >
            {currentStep === 1 ? 'Cancelar' : 'Voltar'}
          </button>

          {currentStep < 4 ? (
            <button
              onClick={handleNext}
              className="px-6 py-3 rounded-xl font-bold bg-blue-600 text-white hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/30"
            >
              Próximo
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="px-6 py-3 rounded-xl font-bold bg-green-600 text-white hover:bg-green-700 transition-colors shadow-lg shadow-green-500/30 disabled:opacity-50 flex items-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="animate-spin" size={20} />
                  Criando...
                </>
              ) : (
                'Criar Imobiliária'
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
