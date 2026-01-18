
import React, { useState, useEffect, useMemo } from 'react';
import { Lead, Alert, SalesStage } from './types';
import { INITIAL_LEADS } from './constants';
import { generateAlerts } from './services/crmLogic';
import Dashboard from './components/Dashboard';
import FollowupTrack from './components/FollowupTrack';
import StageTrack from './components/StageTrack';
import Sidebar from './components/Sidebar';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'new-leads' | 'followup' | 'interested' | 'visited' | 'old-leads'>('dashboard');
  
  const [leads, setLeads] = useState<Lead[]>(() => {
    const saved = localStorage.getItem('capital_crm_v10');
    return saved ? JSON.parse(saved) : INITIAL_LEADS;
  });

  useEffect(() => {
    localStorage.setItem('capital_crm_v10', JSON.stringify(leads));
  }, [leads]);

  const alerts = useMemo(() => generateAlerts(leads, [], []), [leads]);

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard alerts={alerts} leads={leads} tasks={[]} setTasks={() => {}} />;
      case 'new-leads':
        return (
          <StageTrack 
            title="Fresh Inquiries" 
            subtitle="New leads assigned to partners. Goal: Initial contact within 24 hours."
            stage={SalesStage.NEW_INQUIRY}
            leads={leads} 
            setLeads={setLeads} 
          />
        );
      case 'followup':
        return <FollowupTrack leads={leads} setLeads={setLeads} />;
      case 'interested':
        return (
          <StageTrack 
            title="Interested Clients" 
            subtitle="Leads responding positively. Goal: Convert to site visits."
            stage={SalesStage.INTERESTED}
            leads={leads} 
            setLeads={setLeads} 
          />
        );
      case 'visited':
        return (
          <StageTrack 
            title="Visited Sites" 
            subtitle="Site surveys completed. Goal: Share detailed quotes and plans."
            stage={SalesStage.VISITED}
            leads={leads} 
            setLeads={setLeads} 
          />
        );
      case 'old-leads':
        return (
          <div className="space-y-16 animate-in fade-in duration-700">
            <div className="px-4">
              <h2 className="text-4xl font-black text-slate-900 tracking-tight">Lead Archive</h2>
              <p className="text-base text-slate-400 font-medium mt-2">Historical data for projects closed or lost.</p>
            </div>
            
            <div className="space-y-12">
              <StageTrack 
                title="✅ Closed Won" 
                subtitle="Successfully converted projects. High-priority for referral follow-ups."
                stage={SalesStage.WON}
                leads={leads} 
                setLeads={setLeads} 
              />
              <div className="pt-8 border-t border-slate-100">
                <StageTrack 
                  title="❌ Closed Lost" 
                  subtitle="Inquiries that did not convert. Analysis required for future improvements."
                  stage={SalesStage.LOST}
                  leads={leads} 
                  setLeads={setLeads} 
                />
              </div>
            </div>
          </div>
        );
      default:
        return <Dashboard alerts={alerts} leads={leads} tasks={[]} setTasks={() => {}} />;
    }
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-slate-50 text-slate-900 overflow-hidden">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} alertCount={alerts.length} />
      
      <main className="flex-1 overflow-y-auto h-screen pb-32 md:pb-0">
        <header className="sticky top-0 z-20 bg-white/90 backdrop-blur-xl border-b border-slate-100 p-6 flex justify-between items-center px-6 md:px-12">
          <div className="flex flex-col">
            <h1 className="text-xl font-black text-slate-900 tracking-tight">
              {activeTab === 'dashboard' ? 'Business Intelligence' : 
               activeTab === 'new-leads' ? 'New Leads Board' :
               activeTab === 'followup' ? 'Follow-up Reminders' : 
               activeTab === 'interested' ? 'Interest Tracking' :
               activeTab === 'visited' ? 'Survey Registry' : 
               activeTab === 'old-leads' ? 'Performance Archive' : 'CRM Console'}
            </h1>
            <div className="flex items-center gap-2 mt-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em]">Capital Movers & Builders</p>
            </div>
          </div>
          
          <div className="flex items-center gap-6">
             <div className="hidden md:flex flex-col text-right">
                <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest leading-none mb-1">System Health</span>
                <span className="text-[11px] font-extrabold text-emerald-600 uppercase tracking-wider">Sync Active</span>
             </div>
             <div className="w-12 h-12 rounded-2xl bg-slate-900 flex items-center justify-center text-xl shadow-lg shadow-slate-200">👷</div>
          </div>
        </header>

        <div className="p-6 md:p-12 max-w-[1600px] mx-auto">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;
