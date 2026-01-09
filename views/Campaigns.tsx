
import React, { useState } from 'react';
import { Campaign, BrandSettings } from '../types';
import { generateCampaignStrategy } from '../services/gemini';

interface CampaignsProps {
  campaigns: Campaign[];
  onAddCampaign: (campaign: Campaign) => void;
  onViewPieces: (campaignId: string) => void;
  settings: BrandSettings;
}

const Campaigns: React.FC<CampaignsProps> = ({ campaigns, onAddCampaign, onViewPieces, settings }) => {
  const [showModal, setShowModal] = useState(false);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [aiGoal, setAiGoal] = useState('');
  
  const [newCampaign, setNewCampaign] = useState<Partial<Campaign>>({
    name: '', objective: '', startDate: '2026-01-01', endDate: '2026-01-31', focus: '', status: 'planned', budget: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCampaign.name) return;
    onAddCampaign({ ...newCampaign as Campaign, id: Date.now().toString(), brandId: settings.id });
    setShowModal(false);
  };

  const handlePulseAi = async () => {
    if (!aiGoal) return alert("Define una meta estratégica.");
    setIsAiLoading(true);
    try {
      const strategy = await generateCampaignStrategy(aiGoal, settings);
      setNewCampaign({
        name: strategy.name.toUpperCase(),
        objective: strategy.objective.toUpperCase(),
        focus: strategy.focus.toUpperCase(),
        startDate: '2026-01-01',
        endDate: '2026-01-31',
        status: 'planned',
        budget: strategy.budgetSuggestion
      });
      alert("Estrategia generada con éxito. Revisa el formulario.");
    } catch (e) {
      alert("Error en Pulse IA.");
    } finally {
      setIsAiLoading(false);
    }
  };

  const inputClasses = "w-full p-4 lg:p-5 border-2 border-slate-100 rounded-xl lg:rounded-2xl bg-white text-slate-900 focus:border-slate-950 outline-none transition-all text-[9px] lg:text-[10px] font-black uppercase tracking-widest";

  return (
    <div className="space-y-10 lg:space-y-12 animate-in fade-in duration-500 font-sans pb-20 lg:pb-32">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end bg-white p-8 lg:p-10 rounded-[2rem] lg:rounded-[2.5rem] border border-slate-100 shadow-sm gap-6">
        <div className="space-y-1">
          <h2 className="text-xl lg:text-2xl font-black text-slate-900 tracking-tighter uppercase leading-tight">MÓDULOS DE CAMPAÑA</h2>
          <p className="text-[8px] lg:text-[9px] font-black text-slate-400 uppercase tracking-[0.3em] lg:tracking-[0.4em]">{settings.name} / ADMIN</p>
        </div>
        <button 
          onClick={() => setShowModal(true)}
          className="w-full sm:w-auto bg-slate-950 text-white px-8 lg:px-10 py-4 lg:py-5 rounded-xl lg:rounded-2xl font-black text-[9px] uppercase tracking-[0.3em] hover:bg-emerald-600 transition-all shadow-xl"
        >
          NUEVA CAMPAÑA
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {campaigns.length > 0 ? campaigns.map(campaign => (
          <div key={campaign.id} className="bg-white rounded-[2rem] lg:rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden flex flex-col group hover:border-slate-900 transition-all">
            <div className={`h-1.5 ${campaign.status === 'active' ? 'bg-emerald-500' : 'bg-slate-200'}`} />
            <div className="p-8 lg:p-10 flex-1 space-y-8">
              <div className="flex justify-between items-start gap-4">
                <h3 className="font-black text-slate-900 text-base lg:text-lg leading-tight uppercase tracking-tighter truncate">{campaign.name}</h3>
                <span className={`text-[7px] lg:text-[8px] font-black uppercase px-2 py-1 rounded-full tracking-widest border shrink-0 ${
                  campaign.status === 'active' ? 'bg-emerald-50 border-emerald-100 text-emerald-700' : 'bg-slate-50 border-slate-100 text-slate-500'
                }`}>
                  {campaign.status === 'active' ? 'ON' : 'OFF'}
                </span>
              </div>
              
              <div className="space-y-4">
                <div className="bg-slate-50 p-5 rounded-xl">
                  <p className="text-[7px] font-black text-slate-400 uppercase tracking-widest mb-1">OBJETIVO TÉCNICO</p>
                  <p className="text-[9px] lg:text-[10px] font-black text-slate-900 uppercase truncate">{campaign.objective}</p>
                </div>
                <div className="px-1 space-y-2">
                   <p className="text-[8px] font-bold text-slate-500 uppercase tracking-widest">{campaign.startDate} / {campaign.endDate}</p>
                   <p className="text-[9px] text-slate-400 font-medium uppercase tracking-tight leading-relaxed line-clamp-2">{campaign.focus}</p>
                </div>
              </div>
            </div>
            
            <div className="bg-slate-50/50 p-6 lg:p-8 border-t border-slate-100 flex justify-between items-center">
              <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest">PPTO: {campaign.budget || 'N/A'}</span>
              <button 
                onClick={() => onViewPieces(campaign.id)}
                className="text-[8px] lg:text-[9px] font-black text-slate-950 uppercase tracking-[0.2em] bg-white px-4 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-950 hover:text-white transition-all"
              >
                VER PIEZAS
              </button>
            </div>
          </div>
        )) : (
          <div className="col-span-full py-32 lg:py-40 text-center bg-white rounded-[2.5rem] lg:rounded-[3rem] border border-dashed border-slate-200 p-8">
             <p className="text-[9px] lg:text-[10px] font-black text-slate-300 uppercase tracking-[0.4em] lg:tracking-[0.5em]">No se detectan campañas activas</p>
          </div>
        )}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-slate-950/95 backdrop-blur-xl z-[100] flex items-center justify-center p-4 lg:p-6 animate-in fade-in duration-300">
          <div className="bg-white rounded-[2.5rem] lg:rounded-[3.5rem] shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto border border-white/20">
            <div className="p-8 lg:p-10 border-b flex justify-between items-center bg-slate-50/50 sticky top-0 z-10 backdrop-blur-md">
              <div className="space-y-1">
                <h3 className="font-black text-xl lg:text-2xl text-slate-900 tracking-tighter uppercase leading-tight">Arquitectura Estratégica</h3>
                <p className="text-[9px] text-slate-400 font-black uppercase tracking-[0.3em] lg:tracking-[0.4em]">Vertical: {settings.businessCategory}</p>
              </div>
              <button onClick={() => setShowModal(false)} className="text-slate-300 hover:text-slate-950 text-3xl lg:text-4xl leading-none">&times;</button>
            </div>
            
            <div className="flex flex-col lg:grid lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-100">
              {/* Sección Pulse IA */}
              <div className="lg:col-span-4 bg-slate-50/50 p-8 lg:p-10 space-y-6 lg:space-y-8">
                 <div className="space-y-2">
                    <p className="text-[9px] font-black text-emerald-600 uppercase tracking-[0.3em]">IA PULSE / GENERATOR</p>
                    <p className="text-[9px] lg:text-[10px] text-slate-500 font-bold leading-relaxed uppercase">La IA diseñará la estructura técnica basada en tu meta.</p>
                 </div>
                 <textarea 
                    value={aiGoal}
                    onChange={e => setAiGoal(e.target.value)}
                    placeholder="EJ: POSICIONAR MI AGENCIA EN EL MERCADO B2B..."
                    className="w-full p-4 lg:p-5 bg-white border-2 border-slate-200 rounded-xl lg:rounded-2xl h-32 text-[10px] font-bold uppercase resize-none outline-none focus:border-emerald-500 shadow-inner"
                 />
                 <button 
                  onClick={handlePulseAi}
                  disabled={isAiLoading}
                  className="w-full py-4 lg:py-5 bg-emerald-600 text-white rounded-xl lg:rounded-2xl font-black text-[9px] uppercase tracking-[0.3em] shadow-xl hover:bg-emerald-500 transition-all disabled:opacity-50"
                 >
                   {isAiLoading ? 'PROCESANDO...' : 'PULSO IA ESTRATÉGICO'}
                 </button>
              </div>

              {/* Formulario */}
              <form onSubmit={handleSubmit} className="lg:col-span-8 p-8 lg:p-10 space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="sm:col-span-2">
                    <label className="text-[8px] lg:text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Nombre Campaña</label>
                    <input required className={inputClasses} value={newCampaign.name} onChange={e => setNewCampaign({...newCampaign, name: e.target.value})} />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="text-[8px] lg:text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Objetivo Master</label>
                    <input className={inputClasses} value={newCampaign.objective} onChange={e => setNewCampaign({...newCampaign, objective: e.target.value})} />
                  </div>
                  <div>
                    <label className="text-[8px] lg:text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Inicio</label>
                    <input type="date" className={inputClasses} value={newCampaign.startDate} onChange={e => setNewCampaign({...newCampaign, startDate: e.target.value})} />
                  </div>
                  <div>
                    <label className="text-[8px] lg:text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Fin</label>
                    <input type="date" className={inputClasses} value={newCampaign.endDate} onChange={e => setNewCampaign({...newCampaign, endDate: e.target.value})} />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="text-[8px] lg:text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Foco Estratégico</label>
                    <textarea className={`${inputClasses} h-24 lg:h-28 pt-4`} value={newCampaign.focus} onChange={e => setNewCampaign({...newCampaign, focus: e.target.value})} />
                  </div>
                </div>
                <div className="pt-4 lg:pt-6">
                  <button type="submit" className="w-full py-5 lg:py-6 bg-slate-950 text-white rounded-xl lg:rounded-[2rem] font-black uppercase tracking-[0.4em] text-[10px] shadow-2xl hover:bg-slate-900 transition-all">
                    GUARDAR CAMPAÑA
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Campaigns;
