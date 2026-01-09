
import React from 'react';
import { ContentPiece, BrandSettings, ContentStatus } from '../types';

interface AnalyticsProps {
  pieces: ContentPiece[];
  settings: BrandSettings;
}

const Analytics: React.FC<AnalyticsProps> = ({ pieces, settings }) => {
  const brandPieces = pieces.filter(p => p.brandId === settings.id);
  const totalPieces = brandPieces.length;
  
  const pillarStats = settings.pillars.map(pName => {
    const count = brandPieces.filter(piece => piece.pillar === pName).length;
    return {
      name: pName,
      count: count,
      percent: totalPieces > 0 ? Math.round((count / totalPieces) * 100) : 0
    };
  });

  const getCount = (status: ContentStatus) => brandPieces.filter(p => p.status === status).length;
  const mainPillar = [...pillarStats].sort((a, b) => b.percent - a.percent)[0]?.name || 'Generales';
  
  const suggestion = settings.businessCategory.includes('Software') 
    ? `Impulsar ${mainPillar} para captación técnica en ${settings.city}.`
    : `Priorizar ${mainPillar} para impacto inmediato en ${settings.city}.`;

  return (
    <div className="space-y-8 lg:space-y-10 animate-in fade-in duration-700 font-sans pb-20 lg:pb-32">
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
        
        {/* Balance de Contenidos */}
        <div className="lg:col-span-2 bg-white p-8 lg:p-10 rounded-[2rem] lg:rounded-3xl border border-slate-100 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none hidden sm:block">
            <div className="text-6xl font-black">DATA</div>
          </div>
          <p className="text-[8px] lg:text-[9px] font-black uppercase text-slate-400 tracking-[0.3em] mb-4 lg:mb-2">BALANCE ESTRATÉGICO / {settings.name}</p>
          <h3 className="text-xl lg:text-2xl font-black text-slate-900 tracking-tighter mb-8 uppercase">Vertical: {settings.businessCategory}</h3>
          
          <div className="space-y-6 lg:space-y-7">
            {pillarStats.map((s, i) => (
              <div key={i} className="space-y-2">
                <div className="flex justify-between text-[9px] lg:text-[10px] font-black uppercase tracking-widest text-slate-600">
                  <span className="truncate pr-4">{s.name}</span>
                  <span className="text-emerald-600 font-black shrink-0">{s.percent}%</span>
                </div>
                <div className="w-full bg-slate-50 h-2 rounded-full overflow-hidden border border-slate-100">
                  <div 
                    className="bg-slate-950 h-full rounded-full transition-all duration-1000" 
                    style={{ width: `${s.percent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sync Status */}
        <div className="bg-slate-950 p-8 lg:p-10 rounded-[2rem] lg:rounded-3xl shadow-2xl relative flex flex-col justify-between overflow-hidden border border-slate-800">
          <div>
            <p className="text-[8px] lg:text-[9px] font-black uppercase text-emerald-500 tracking-[0.3em] mb-3">SYNC STATUS</p>
            <h3 className="text-lg lg:text-xl font-black text-white tracking-tighter uppercase mb-4">Conectividad</h3>
            <p className="text-[9px] lg:text-[10px] text-slate-400 font-bold leading-relaxed uppercase tracking-tight">
              Anclaje de datos para {settings.name}.
            </p>
          </div>
          
          <div className="space-y-3 mt-8 lg:mt-0">
            <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/10">
              <span className="text-[8px] font-black text-white tracking-widest uppercase">META API</span>
              <span className="text-[7px] font-black text-slate-500 uppercase">STANDBY</span>
            </div>
            <button className="w-full mt-4 py-4 bg-emerald-600 text-white rounded-xl text-[8px] lg:text-[9px] font-black uppercase tracking-[0.2em] hover:bg-emerald-500 transition-all shadow-lg shadow-emerald-500/10">
              SINCRO BUSINESS
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
        {/* Workflow Operativo */}
        <div className="bg-white p-8 lg:p-12 rounded-[2rem] lg:rounded-3xl border border-slate-100 shadow-sm">
          <h3 className="text-base lg:text-lg font-black text-slate-900 uppercase tracking-tighter mb-8 lg:mb-10">Estado de Flujo / {settings.name}</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-6 lg:p-8 bg-slate-50 rounded-2xl border border-slate-100 flex flex-col justify-center">
               <p className="text-3xl lg:text-4xl font-black text-slate-900 mb-1">{getCount(ContentStatus.IDEA)}</p>
               <p className="text-[8px] lg:text-[9px] font-black text-slate-400 uppercase tracking-widest">IDEAS EN BANCO</p>
            </div>
            <div className="p-6 lg:p-8 bg-amber-50/50 rounded-2xl border border-amber-100 flex flex-col justify-center">
               <p className="text-3xl lg:text-4xl font-black text-amber-700 mb-1">{getCount(ContentStatus.REVIEW)}</p>
               <p className="text-[8px] lg:text-[9px] font-black text-amber-600 uppercase tracking-widest">PENDIENTES VECTRA</p>
            </div>
          </div>
        </div>

        {/* Pulso IA */}
        <div className="bg-white p-8 lg:p-12 rounded-[2rem] lg:rounded-3xl border border-slate-100 shadow-sm group">
          <h3 className="text-base lg:text-lg font-black text-slate-900 uppercase tracking-tighter mb-8 lg:mb-10 flex items-center space-x-3">
            <span className="w-2 h-2 rounded-full bg-slate-950"></span>
            <span>DIAGNÓSTICO IA</span>
          </h3>
          <div className="space-y-6">
            <div className="p-5 lg:p-6 bg-slate-50 rounded-xl lg:rounded-2xl border border-slate-100">
               <p className="text-[9px] lg:text-[10px] font-black text-slate-900 uppercase tracking-tight mb-2">Trend Awareness</p>
               <p className="text-[8px] lg:text-[9px] text-slate-500 font-bold uppercase tracking-tight leading-relaxed">
                 Detectamos oportunidad crítica en <strong>{mainPillar}</strong> para este trimestre.
               </p>
            </div>
            <div className="p-6 lg:p-8 border-2 border-dashed border-slate-200 rounded-[1.5rem] lg:rounded-[2rem] text-center">
              <p className="text-[10px] lg:text-xs text-slate-900 font-black leading-relaxed uppercase italic">
                "{suggestion}"
              </p>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default Analytics;
