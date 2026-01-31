
import React from 'react';
import { useTenant } from '../contexts/TenantContext';
import { AgencyProfile } from '../types';
import { DashboardRural } from './Dashboard/DashboardRural';
import { DashboardTraditional } from './Dashboard/DashboardTraditional';

export const Dashboard: React.FC = () => {
  const { niche, setNiche } = useTenant();

  return (
    <div className="space-y-4">
       {/* Dev Switcher for easier testing */}
       <div className="flex justify-end opacity-50 hover:opacity-100 transition-opacity">
          <button 
            onClick={() => setNiche(niche === AgencyProfile.RURAL ? AgencyProfile.TRADITIONAL : AgencyProfile.RURAL)}
            className="text-xs bg-slate-200 px-3 py-1 rounded-full text-slate-500 hover:bg-slate-300"
          >
            Switch View (Dev Mode)
          </button>
       </div>

       {niche === AgencyProfile.RURAL ? <DashboardRural /> : <DashboardTraditional />}
    </div>
  );
};
