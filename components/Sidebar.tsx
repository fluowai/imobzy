import React from 'react';
import { NavLink } from 'react-router-dom';
import { User, AgencyProfile } from '../types';
import { useTenant } from '../contexts/TenantContext';

interface SidebarProps {
  user: User;
}

export const Sidebar: React.FC<SidebarProps> = ({ user }) => {
  const { niche } = useTenant();
  
  // Define visibility for each niche
  const isRural = niche === AgencyProfile.RURAL;

  const menuItems = [
    { path: '/', label: 'Dashboard', icon: '🎛️', exact: true, visible: true },
    { path: '/properties', label: 'Cadastro de Imóveis', icon: '🏠', visible: true },
    { path: '/landing-page', label: 'Landing Pages', icon: '✨', visible: true },
    { path: '/crm', label: 'Leads & CRM', icon: '👥', visible: true },
    { path: '/agenda', label: 'Agenda', icon: '📅', visible: true },
    { path: '/proposals', label: 'Contratos', icon: '📄', visible: true },
    { path: '/inbox', label: 'Mensagens', icon: '📞', visible: true },
    { path: '/whatsapp_conn', label: 'Conexões WhatsApp', icon: '⚙️', visible: true },
    { path: '/bi_rural', label: 'BI & Rural', icon: '🌓', visible: isRural },
    { path: '/text_editor', label: 'Editor de Textos', icon: 'T', visible: true },
    { path: '/ia_studio', label: 'IA Studio', icon: '✨', visible: true },
    { path: '/migration', label: 'Migração', icon: '🛢️', visible: true },
    { path: '/config', label: 'Configurações', icon: '⚙️', visible: true },
    { path: '/super_admin', label: 'Super Admin', icon: '🛡️', visible: true },
  ];

  const activeColorClass = isRural ? 'bg-emerald-600' : 'bg-blue-600';
  const logoColorClass = isRural ? 'text-emerald-500' : 'text-blue-500';

  return (
    <div className="w-80 bg-[#0a0a0a] flex flex-col h-screen text-slate-400 overflow-hidden shrink-0 border-r border-white/5">
      <div className="p-8 border-b border-white/5">
        <div className="flex items-center gap-3">
          <div className={`w-8 h-8 ${activeColorClass} rounded flex items-center justify-center text-white font-bold`}>I</div>
          <span className="text-xl font-bold text-white tracking-tight">Imobzy</span>
        </div>
      </div>
      
      <nav className="flex-1 py-4 overflow-y-auto custom-scrollbar">
        {menuItems.filter(item => item.visible).map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.exact}
            className={({ isActive }) => `w-full flex items-center gap-4 px-8 py-4 transition-all text-left relative ${
              isActive 
                ? 'text-white bg-white/5' 
                : 'hover:text-white hover:bg-white/5'
            }`}
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <div className={`absolute left-0 top-2 bottom-2 w-1 ${activeColorClass} rounded-r`} />
                )}
                <span className={`text-xl ${isActive ? 'text-white' : 'text-slate-500'}`}>
                  {item.icon}
                </span>
                <span className="text-base font-medium">{item.label}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>
      
      <div className="p-6 border-t border-white/5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-sm font-bold text-white uppercase">
            {user.name.substring(0, 2)}
          </div>
          <div className="flex-1 truncate">
            <p className="text-sm font-semibold text-white truncate">{user.name}</p>
            <p className="text-xs text-slate-500 truncate capitalize">{user.role.toLowerCase().replace('_', ' ')}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
