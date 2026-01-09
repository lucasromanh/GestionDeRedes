
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Dashboard from './views/Dashboard';
import Editor from './views/Editor';
import CalendarView from './views/CalendarView';
import Campaigns from './views/Campaigns';
import Analytics from './views/Analytics';
import { UserRole, BrandSettings, ContentPiece, Campaign, Interaction } from './types';
import { BRANDS, INITIAL_BRAND_SETTINGS, SEED_PIECES } from './constants';
import { generateCommunityReply } from './services/gemini';

const INITIAL_CAMPAIGNS: Campaign[] = [
  { id: 'c1', brandId: 'b1', name: 'VERANO SALUDABLE', objective: 'AWARENESS HIDRATACIÓN', startDate: '2026-01-01', endDate: '2026-01-31', focus: 'PROTECTORES SOLARES', status: 'active', budget: '$45,000' },
  { id: 'c2', brandId: 'b5', name: 'LAUNCH PWA 2026', objective: 'CONVERSIÓN TECH', startDate: '2026-01-15', endDate: '2026-02-15', focus: 'OPTIMIZACIÓN MOBILE', status: 'planned', budget: '$120,000' }
];

const INITIAL_INTERACTIONS: Interaction[] = [
  { id: 'i1', brandId: 'b1', user: '@marta_cafayate', text: '¿Tienen stock de la crema X?', reply: '', loading: false },
  { id: 'i2', brandId: 'b2', user: '@dev_salta', text: '¿Qué opinas de Clean Architecture?', reply: '', loading: false },
  { id: 'i3', brandId: 'b4', user: '@industrial_corp', text: 'Necesito cotización para ISO 14001.', reply: '', loading: false },
];

const App: React.FC = () => {
  const [activeView, setActiveView] = useState('dashboard');
  const [userRole, setUserRole] = useState<UserRole>(UserRole.EDITOR);
  
  // Manejo de marcas con orden persistente
  const [allBrands, setAllBrands] = useState<BrandSettings[]>(() => {
    const savedOrder = localStorage.getItem('planner_brand_order');
    if (savedOrder) {
      try {
        const orderedIds = JSON.parse(savedOrder) as string[];
        // Reconstruimos el array basándonos en el orden guardado
        return orderedIds
          .map(id => BRANDS.find(b => b.id === id))
          .filter(Boolean) as BrandSettings[];
      } catch (e) {
        return BRANDS;
      }
    }
    return BRANDS;
  });

  const [settings, setSettings] = useState<BrandSettings>(allBrands[0] || INITIAL_BRAND_SETTINGS);
  const [pieces, setPieces] = useState<ContentPiece[]>(SEED_PIECES);
  const [campaigns, setCampaigns] = useState<Campaign[]>(INITIAL_CAMPAIGNS);
  const [interactions, setInteractions] = useState<Interaction[]>(INITIAL_INTERACTIONS);
  const [editingPiece, setEditingPiece] = useState<ContentPiece | null>(null);
  const [campaignFilter, setCampaignFilter] = useState<string | null>(null);

  // Guardar orden cuando cambie allBrands
  useEffect(() => {
    const orderIds = allBrands.map(b => b.id);
    localStorage.setItem('planner_brand_order', JSON.stringify(orderIds));
  }, [allBrands]);

  const switchBrand = (brandId: string) => {
    const brand = allBrands.find(b => b.id === brandId);
    if (brand) setSettings(brand);
  };

  const handleReorderBrands = (newOrder: BrandSettings[]) => {
    setAllBrands(newOrder);
  };

  const handleAddBrand = (brand: BrandSettings) => {
    setAllBrands(prev => [...prev, brand]);
    setSettings(brand);
  };

  const toggleRole = () => setUserRole(prev => prev === UserRole.OWNER ? UserRole.EDITOR : UserRole.OWNER);

  const handleSavePiece = (newPiece: ContentPiece) => {
    setPieces(prev => {
      const p = { ...newPiece, brandId: settings.id };
      const exists = prev.find(item => item.id === p.id);
      return exists ? prev.map(item => item.id === p.id ? p : item) : [p, ...prev];
    });
    setEditingPiece(null);
    setActiveView('calendar');
  };

  const handleEditPiece = (piece: ContentPiece) => {
    setEditingPiece(piece);
    setActiveView('editor');
  };

  const handleAddCampaign = (campaign: Campaign) => setCampaigns(prev => [...prev, { ...campaign, brandId: settings.id }]);

  const handleAiReply = async (id: string) => {
    setInteractions(prev => prev.map(i => i.id === id ? { ...i, loading: true } : i));
    const interaction = interactions.find(i => i.id === id);
    if (!interaction) return;
    try {
      const reply = await generateCommunityReply(interaction.text, settings);
      setInteractions(prev => prev.map(i => i.id === id ? { ...i, reply, loading: false } : i));
    } catch (e) {
      setInteractions(prev => prev.map(i => i.id === id ? { ...i, loading: false } : i));
    }
  };

  const renderView = () => {
    const brandCampaigns = campaigns.filter(c => c.brandId === settings.id);
    const brandInteractions = interactions.filter(i => i.brandId === settings.id);

    switch (activeView) {
      case 'dashboard':
        return (
          <Dashboard 
            pieces={pieces} 
            settings={settings} 
            brands={allBrands} 
            onSwitchBrand={switchBrand} 
            onEditPiece={handleEditPiece} 
            onAddBrand={handleAddBrand} 
            onReorderBrands={handleReorderBrands}
            onViewCalendar={() => setActiveView('calendar')} 
          />
        );
      case 'editor':
        return <Editor settings={settings} userRole={userRole} initialPiece={editingPiece} onSave={handleSavePiece} />;
      case 'calendar':
        return <CalendarView settings={settings} pieces={pieces.filter(p => p.brandId === settings.id)} onEditPiece={handleEditPiece} campaignFilter={campaignFilter} onClearFilter={() => setCampaignFilter(null)} />;
      case 'campaigns':
        return <Campaigns campaigns={brandCampaigns} onAddCampaign={handleAddCampaign} onViewPieces={(id) => {setCampaignFilter(id); setActiveView('calendar');}} settings={settings} />;
      case 'analytics':
        return <Analytics pieces={pieces} settings={settings} />;
      case 'community':
        return (
          <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm overflow-hidden animate-in fade-in duration-500 font-sans">
             <div className="p-10 border-b flex justify-between items-center bg-slate-50/50">
               <h3 className="font-black text-slate-900 uppercase tracking-widest text-xs">GESTIÓN BUSINESS / {settings.name}</h3>
               <span className="text-[9px] font-black text-emerald-600 bg-emerald-50 px-4 py-2 rounded-full border border-emerald-100 uppercase tracking-widest">Cuenta Vinculada</span>
             </div>
             <div className="divide-y divide-slate-50">
               {brandInteractions.length > 0 ? brandInteractions.map(i => (
                 <div key={i.id} className="p-10 hover:bg-slate-50/30 transition-all">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">{i.user}</p>
                    <p className="text-sm text-slate-600 font-medium leading-relaxed italic mb-6">"{i.text}"</p>
                    {i.reply ? (
                      <div className="p-8 bg-emerald-50/50 border border-emerald-100 rounded-[2rem]">
                        <p className="text-xs text-emerald-900 font-bold leading-relaxed">{i.reply}</p>
                      </div>
                    ) : (
                      <button onClick={() => handleAiReply(i.id)} disabled={i.loading} className="bg-slate-900 text-white px-8 py-4 rounded-xl font-black uppercase tracking-widest text-[9px] hover:bg-emerald-600 transition-all disabled:opacity-50">
                        {i.loading ? 'ANALIZANDO...' : 'GENERAR RESPUESTA ESTRATÉGICA'}
                      </button>
                    )}
                 </div>
               )) : (
                 <div className="py-32 text-center text-slate-300 font-black uppercase text-[10px] tracking-[0.4em]">SIN INTERACCIONES PENDIENTES</div>
               )}
             </div>
          </div>
        );
      default:
        return (
          <Dashboard 
            pieces={pieces} 
            settings={settings} 
            brands={allBrands} 
            onSwitchBrand={switchBrand} 
            onEditPiece={handleEditPiece} 
            onAddBrand={handleAddBrand} 
            onReorderBrands={handleReorderBrands}
            onViewCalendar={() => setActiveView('calendar')} 
          />
        );
    }
  };

  return (
    <Layout activeView={activeView} setActiveView={setActiveView} userRole={userRole} toggleRole={toggleRole} onCreateNew={() => {setEditingPiece(null); setActiveView('editor');}} settings={settings}>
      {renderView()}
    </Layout>
  );
};

export default App;
