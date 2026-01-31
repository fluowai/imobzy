import React, { useEffect, useState } from 'react';
import { setCurrentTenantId } from '../services/supabase';
import { useSupabaseStatus } from '../hooks/useSupabase';

interface SupabaseInitializerProps {
  children: React.ReactNode;
}

/**
 * Component to initialize Supabase connection and tenant context
 * Place this at the root of your app
 */
export const SupabaseInitializer: React.FC<SupabaseInitializerProps> = ({ children }) => {
  const { isConfigured, isConnected } = useSupabaseStatus();
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    const initializeSupabase = () => {
      // Check if tenant ID is already set
      let tenantId = localStorage.getItem('imobzy_tenant_id');

      // If not set, use demo tenant for development
      if (!tenantId) {
        // Demo tenant ID from seed data
        tenantId = '00000000-0000-0000-0000-000000000001';
        setCurrentTenantId(tenantId);
        console.log('🎯 Using demo tenant for development');
      }

      setIsInitialized(true);
    };

    initializeSupabase();
  }, []);

  // Show warning if Supabase is not configured
  if (!isConfigured) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-8">
        <div className="max-w-2xl bg-white rounded-2xl shadow-xl p-8 border-2 border-amber-200">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center text-3xl">
              ⚠️
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">Supabase Não Configurado</h2>
              <p className="text-slate-600">Configure as credenciais para continuar</p>
            </div>
          </div>

          <div className="bg-slate-50 rounded-lg p-6 mb-6">
            <h3 className="font-bold text-slate-800 mb-3">📋 Passos para configurar:</h3>
            <ol className="list-decimal list-inside space-y-2 text-slate-700">
              <li>Crie um projeto no <a href="https://supabase.com" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Supabase</a></li>
              <li>Execute os scripts SQL da pasta <code className="bg-slate-200 px-2 py-1 rounded">database/</code></li>
              <li>Copie suas credenciais em Settings → API</li>
              <li>Crie o arquivo <code className="bg-slate-200 px-2 py-1 rounded">.env.local</code> na raiz do projeto</li>
              <li>Adicione as variáveis:</li>
            </ol>
          </div>

          <div className="bg-slate-900 rounded-lg p-4 mb-6 font-mono text-sm text-green-400">
            <div>VITE_SUPABASE_URL=https://seu-projeto.supabase.co</div>
            <div>VITE_SUPABASE_ANON_KEY=sua-chave-anon-aqui</div>
          </div>

          <div className="flex gap-3">
            <a
              href="https://supabase.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 px-6 py-3 bg-emerald-600 text-white font-bold rounded-lg hover:bg-emerald-700 transition-colors text-center"
            >
              Criar Projeto Supabase
            </a>
            <button
              onClick={() => window.location.reload()}
              className="flex-1 px-6 py-3 bg-slate-200 text-slate-700 font-bold rounded-lg hover:bg-slate-300 transition-colors"
            >
              Recarregar Página
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Show connection status
  if (isConfigured && !isConnected) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-8">
        <div className="max-w-md bg-white rounded-2xl shadow-xl p-8 text-center">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center text-3xl mx-auto mb-4">
            🔌
          </div>
          <h2 className="text-2xl font-bold text-slate-800 mb-2">Erro de Conexão</h2>
          <p className="text-slate-600 mb-6">
            Não foi possível conectar ao Supabase. Verifique suas credenciais e tente novamente.
          </p>
          <button
            onClick={() => window.location.reload()}
            className="px-6 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-colors"
          >
            Tentar Novamente
          </button>
        </div>
      </div>
    );
  }

  // Show loading while initializing
  if (!isInitialized) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-600 font-medium">Inicializando Supabase...</p>
        </div>
      </div>
    );
  }

  // Success - show connection indicator
  return (
    <>
      {children}
      
      {/* Connection indicator (bottom-right corner) */}
      <div className="fixed bottom-4 right-4 z-50">
        <div className="bg-white rounded-full shadow-lg px-4 py-2 flex items-center gap-2 border border-emerald-200">
          <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
          <span className="text-xs font-medium text-slate-700">Supabase Conectado</span>
        </div>
      </div>
    </>
  );
};
