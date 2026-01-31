import React, { useState } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { PropertyManager } from './components/PropertyManager';
import { LeadCRM } from './components/LeadCRM';
import { EvolutionInbox } from './components/EvolutionInbox';
import { SiteBuilder } from './components/SiteBuilder';
import { LandingPageBuilder } from './components/LandingPageBuilder/LandingPageBuilder';
import { LandingPagesManager } from './components/LandingPage/LandingPagesManager';
import { PRDViewer } from './components/PRDViewer';
import { Proposals } from './components/Proposals';
import { LeadCapture } from './components/LeadCapture';
import { IAStudio } from './components/IAStudio';
import { Agenda } from './components/Agenda';
import { BIRural } from './components/BIRural';
import { TextEditor } from './components/TextEditor';
import { SuperAdmin } from './components/SuperAdmin';
import { ConfigAgency } from './components/ConfigAgency';
import { OnboardingSteps } from './components/Onboarding/OnboardingSteps';
import { ImobzyLanding } from './components/LandingPage/ImobzyLanding';
import { PublicLandingPage } from './components/LandingPage/PublicLandingPage';
import { TemplateFazendaVip } from './components/SiteBuilder/Templates/Rural/TemplateFazendaVip';
import TemplateFazendasBrasilClone from './components/SiteBuilder/Templates/Rural/TemplateFazendasBrasilClone';
import { TemplateElegance } from './components/SiteBuilder/Templates/Urban/TemplateElegance';
import { RuralPropertyEnrichmentForm } from './components/RuralPropertyEnrichmentForm';
import { useTenant } from './contexts/TenantContext';
import { User, AgencyProfile } from './types';

const App: React.FC = () => {
  const location = useLocation();
  const { niche, setNiche, tenantName } = useTenant();
  
  // Mock User - In real app, comes from AuthContext
  const currentUser: User = {
    id: 'u1',
    name: 'Carlos Arquiteto',
    email: 'carlos@imobiliaria.com',
    role: 'OWNER',
    tenantId: 't1'
  };

  const isOnboarding = location.pathname === '/onboarding';
  const isLandingPage = location.pathname === '/lp' || location.pathname.startsWith('/lp/');
  const isTemplate = location.pathname.startsWith('/templates/');

  const getHeaderTitle = () => {
    const path = location.pathname;
    // ... existing logic ...
    if (path === '/') return 'Dashboard';
    if (path.startsWith('/properties')) return 'Cadastro de Imóveis';
    if (path.startsWith('/landing-page')) return '✨ Landing Page Builder';
    if (path.startsWith('/site')) return 'Site Builder & Templates';
    if (path.startsWith('/crm')) return 'Leads & CRM';
    if (path.startsWith('/inbox')) return 'Mensagens';
    if (path.startsWith('/bi_rural')) return 'BI & Analytics';
    if (path.startsWith('/super_admin')) return 'Super Admin';
    if (path.startsWith('/config')) return 'Configurações';
    return 'Imobzy';
  };

  if (isTemplate) {
      return (
          <Routes>
              <Route path="/templates/rural/agro" element={<TemplateFazendaVip />} />
              <Route path="/templates/rural/fazendas-brasil" element={<TemplateFazendasBrasilClone />} />
              <Route path="/templates/urban/glass" element={<TemplateElegance />} />
              <Route path="/templates/rural/enrichment" element={<RuralPropertyEnrichmentForm />} />
          </Routes>
      );
  }

  if (isLandingPage) {
     return (
        <Routes>
            <Route path="/lp" element={<ImobzyLanding />} />
            <Route path="/lp/:slug" element={<PublicLandingPage />} />
        </Routes>
     );
  }

  if (isOnboarding) {
    return (
        <Routes>
            <Route path="/onboarding" element={<OnboardingSteps />} />
        </Routes>
    );
  }

  return (
    <div className="flex h-screen bg-[#fcfcfc] overflow-hidden">
      <Sidebar user={currentUser} />
      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="h-16 bg-white border-b flex items-center justify-between px-8 shadow-sm shrink-0">
          <div className="flex items-center gap-4">
             <h1 className="text-xl font-semibold text-slate-800">
               {getHeaderTitle()}
             </h1>
             <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase border ${
               niche === AgencyProfile.RURAL ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-blue-50 text-blue-600 border-blue-100'
             }`}>
               {niche === AgencyProfile.RURAL ? 'Perfil Rural' : 'Perfil Tradicional'}
             </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-secondary font-medium">Tenant: <strong>{tenantName}</strong></span>
            <div className="h-8 w-[1px] bg-slate-200 mx-2" />
            <button className="text-slate-400 hover:text-primary">🔔</button>
          </div>
        </header>
        <div className="flex-1 overflow-y-auto p-8 bg-[#f9fafb]">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/properties" element={<PropertyManager agencyProfile={niche} />} />
            <Route path="/landing-page" element={<LandingPageBuilder />} />
            <Route path="/crm" element={<LeadCRM />} />
            <Route path="/inbox" element={<EvolutionInbox />} />
            <Route path="/site" element={<SiteBuilder />} />
            <Route path="/proposals" element={<Proposals />} />
            <Route path="/capture" element={<LeadCapture />} />
            <Route path="/ia_studio" element={<IAStudio />} />
            <Route path="/agenda" element={<Agenda />} />
            <Route path="/bi_rural" element={<BIRural />} />
            <Route path="/text_editor" element={<TextEditor />} />
            <Route path="/super_admin" element={<SuperAdmin />} />
            <Route path="/config" element={<ConfigAgency profile={niche} setProfile={setNiche} />} />
            <Route path="/prd" element={<PRDViewer />} />
            <Route path="/onboarding" element={<OnboardingSteps />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </main>
    </div>
  );
};

export default App;
