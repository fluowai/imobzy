import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { AgencyProfile } from '../types';

interface TenantContextProps {
  niche: AgencyProfile;
  setNiche: (niche: AgencyProfile) => void;
  tenantName: string;
  setTenantName: (name: string) => void;
  primaryColor: string;
  theme: 'light' | 'dark';
}

const TenantContext = createContext<TenantContextProps | undefined>(undefined);

export const TenantProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Default to RURAL for this demo, but ideally starts null or from local storage
  const [niche, setNicheState] = useState<AgencyProfile>(() => {
    const saved = localStorage.getItem('imobzy_niche');
    return (saved as AgencyProfile) || AgencyProfile.RURAL;
  });

  const [tenantName, setTenantNameState] = useState(() => {
    return localStorage.getItem('imobzy_tenantName') || 'Minha Imobiliária';
  });

  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  const setNiche = (newNiche: AgencyProfile) => {
    setNicheState(newNiche);
    localStorage.setItem('imobzy_niche', newNiche);
  };

  const setTenantName = (name: string) => {
    setTenantNameState(name);
    localStorage.setItem('imobzy_tenantName', name);
  };

  // Derived properties based on Niche
  const primaryColor = niche === AgencyProfile.RURAL ? '#059669' : '#2563eb'; // Emerald vs Blue

  return (
    <TenantContext.Provider value={{ niche, setNiche, tenantName, setTenantName, primaryColor, theme }}>
      {children}
    </TenantContext.Provider>
  );
};

export const useTenant = () => {
  const context = useContext(TenantContext);
  if (!context) {
    throw new Error('useTenant must be used within a TenantProvider');
  }
  return context;
};
