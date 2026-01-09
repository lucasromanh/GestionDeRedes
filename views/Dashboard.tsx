
import React, { useState, useEffect } from 'react';
import { ContentStatus, ContentPiece, BrandSettings } from '../types';

interface DashboardProps {
  onViewCalendar: () => void;
  pieces: ContentPiece[];
  settings: BrandSettings;
  brands: BrandSettings[];
  onSwitchBrand: (brandId: string) => void;
  onEditPiece: (piece: ContentPiece) => void;
  onAddBrand: (brand: BrandSettings) => void;
  onReorderBrands: (newOrder: BrandSettings[]) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ 
  onViewCalendar, pieces, settings, brands, onSwitchBrand, onEditPiece, onAddBrand, onReorderBrands
}) => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [draggedItemIndex, setDraggedItemIndex] = useState<number | null>(null);

  const [newBrand, setNewBrand] = useState<Partial<BrandSettings>>({
    name: '', businessCategory: '', city: 'Salta Capital', tone: 'Profesional', address: '', phone: '', whatsapp: '', pillars: [], prohibitedWords: []
  });
  const [pillarsInput, setPillarsInput] = useState('General, Comunidad, Promo');

  const handleDragStart = (e: React.DragEvent, index: number) => {
    setDraggedItemIndex(index);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent, targetIndex: number) => {
    e.preventDefault();
    if (draggedItemIndex === null || draggedItemIndex === targetIndex) return;

    const newOrder = [...brands];
    const draggedItem = newOrder[draggedItemIndex];
    newOrder.splice(draggedItemIndex, 1);
    newOrder.splice(targetIndex, 0, draggedItem);
    
    onReorderBrands(newOrder);
    setDraggedItemIndex(null);
  };

  const handleSaveBrand = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBrand.name || !newBrand.businessCategory) return alert("Completa los campos obligatorios.");
    
    const brand: BrandSettings = {
      ...newBrand as BrandSettings,
      id: `b${Date.now()}`,
      pillars: pillarsInput.split(',').map(p => p.trim()).filter(p => p !== ''),
      defaultDisclaimers: { health: 'INFO PROFESIONAL.', promo: 'S.A.S.', meds: 'VER PROSPECTO.' }
    };
    onAddBrand(brand);
    setShowAddModal(false);
    setNewBrand({ name: '', businessCategory: '', city: 'Salta Capital', tone: 'Profesional', address: '', phone: '', whatsapp: '', pillars: [], prohibitedWords: [] });
  };

  const brandPieces = pieces.filter(p => p.brandId === settings.id);
  const pendingReview = brandPieces.filter(p => p.status === ContentStatus.REVIEW);
  const upNext = brandPieces
    .filter(p => p.status === ContentStatus.SCHEDULED || p.status === ContentStatus.APPROVED)
    .sort((a, b) => new Date(a.scheduledDate).getTime() - new Date(b.scheduledDate).getTime())
    .slice(0, 5);

  const inputClasses = "w-full p-4 bg-slate-50 border border-slate-200 rounded-xl outline-none font-black text-slate-950 text-[10px] uppercase tracking-wider focus:border-indigo-600 transition-all";

  return (
    <div className="space-y-10 lg:space-y-16 animate-in fade-in duration-500 font-sans pb-20">
      
      <section className="space-y-6">
        <div className="flex justify-between items-center">
          <h3 className="text-[10px] font-black uppercase text-slate-950 tracking-[0.4em] border-l-2 border-indigo-600 pl-3">GESTIÓN DE CUENTAS (ARRÁSTRAME)</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {brands.map((brand, index) => (
            <div
              key={brand.id}
              draggable
              onDragStart={(e) => handleDragStart(e, index)}
              onDragOver={handleDragOver}
              onDrop={(e) => handleDrop(e, index)}
              className={`relative transition-all duration-300 ${draggedItemIndex === index ? 'opacity-30 scale-95' : 'opacity-100'}`}
            >
              <button
                onClick={() => onSwitchBrand(brand.id)}
                className={`w-full p-8 rounded-[2rem] border-2 text-left relative overflow-hidden transition-all group cursor-grab active:cursor-grabbing ${
                  settings.id === brand.id 
                  ? 'bg-slate-950 border-slate-950 text-white shadow-2xl scale-[1.01]' 
                  : 'bg-white border-slate-100 text-slate-950 hover:border-slate-300 shadow-sm'
                }`}
              >
                <div className="absolute top-4 right-8 flex space-x-1 opacity-20 group-hover:opacity-100 transition-opacity">
                   <div className="w-1 h-1 rounded-full bg-current"></div>
                   <div className="w-1 h-1 rounded-full bg-current"></div>
                   <div className="w-1 h-1 rounded-full bg-current"></div>
                </div>

                <p className={`text-[8px] font-black uppercase tracking-[0.3em] mb-3 ${settings.id === brand.id ? 'text-indigo-400' : 'text-indigo-600'}`}>
                  {brand.businessCategory.split(' ')[0]}
                </p>
                <h4 className="text-xl font-black tracking-tighter uppercase mb-8 leading-tight truncate">{brand.name}</h4>
                <div className="flex items-center justify-between pt-6 border-t border-current/10">
                   <div className="space-y-1">
                      <p className="text-[7px] font-black uppercase opacity-60 tracking-widest">REPOSITORY</p>
                      <p className="text-xs font-black">{pieces.filter(p => p.brandId === brand.id).length} ACTIVAS</p>
                   </div>
                   <div className={`w-3 h-3 rounded-full ${settings.id === brand.id ? 'bg-indigo-500 animate-pulse shadow-[0_0_15px_rgba(99,102,241,0.5)]' : 'bg-slate-200'}`} />
                </div>
              </button>
            </div>
          ))}
          <button 
            onClick={() => setShowAddModal(true)}
            className="p-8 rounded-[2rem] border-2 border-dashed border-slate-200 text-slate-400 flex items-center justify-center hover:bg-white hover:border-indigo-600 hover:text-indigo-600 transition-all bg-slate-50 group min-h-[180px]"
          >
            <span className="text-[9px] font-black uppercase tracking-[0.4em] group-hover:scale-105 transition-transform">+ VINCULAR CUENTA</span>
          </button>
        </div>
      </section>

      {showAddModal && (
        <div className="fixed inset-0 bg-slate-950/90 backdrop-blur-md z-[100] flex items-center justify-center p-6 animate-in fade-in zoom-in duration-300">
          <div className="bg-white rounded-[2.5rem] w-full max-w-lg shadow-2xl overflow-hidden">
            <div className="p-8 border-b border-slate-100 flex justify-between items-center">
              <h3 className="font-black text-slate-950 uppercase tracking-[0.2em] text-xs">VINCULAR NUEVA CUENTA</h3>
              <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-slate-950 text-2xl font-black">&times;</button>
            </div>
            <form onSubmit={handleSaveBrand} className="p-8 space-y-5">
              <div className="space-y-2">
                <label className="text-[8px] font-black text-slate-400 uppercase tracking-widest">NOMBRE DEL NEGOCIO</label>
                <input required className={inputClasses} value={newBrand.name} onChange={e => setNewBrand({...newBrand, name: e.target.value})} placeholder="Ej: Café de la Plaza" />
              </div>
              <div className="space-y-2">
                <label className="text-[8px] font-black text-slate-400 uppercase tracking-widest">CATEGORÍA</label>
                <input required className={inputClasses} value={newBrand.businessCategory} onChange={e => setNewBrand({...newBrand, businessCategory: e.target.value})} placeholder="Ej: Gastronomía" />
              </div>
              <div className="space-y-2">
                <label className="text-[8px] font-black text-slate-400 uppercase tracking-widest">CIUDAD</label>
                <input className={inputClasses} value={newBrand.city} onChange={e => setNewBrand({...newBrand, city: e.target.value})} placeholder="Ej: Salta Capital" />
              </div>
              <div className="space-y-2">
                <label className="text-[8px] font-black text-slate-400 uppercase tracking-widest">PILARES (SEPARADOS POR COMA)</label>
                <input className={inputClasses} value={pillarsInput} onChange={e => setPillarsInput(e.target.value)} />
              </div>
              <div className="pt-4">
                <button type="submit" className="w-full bg-slate-950 text-white py-5 rounded-2xl font-black text-[10px] uppercase tracking-[0.3em] hover:bg-indigo-600 transition-all shadow-xl">
                  FINALIZAR VINCULACIÓN
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
        <div className="lg:col-span-7 bg-white p-6 sm:p-10 rounded-[2.5rem] border border-slate-200 shadow-xl">
          <div className="flex justify-between items-center mb-10">
            <h3 className="text-[9px] font-black text-slate-950 uppercase tracking-[0.4em]">REVISIÓN ({pendingReview.length})</h3>
            <span className="text-[8px] font-black text-amber-700 bg-amber-50 px-3 py-1.5 rounded-full border border-amber-100 uppercase tracking-widest">PENDIENTE</span>
          </div>
          <div className="space-y-4">
            {pendingReview.length > 0 ? pendingReview.map(p => (
              <div key={p.id} onClick={() => onEditPiece(p)} className="p-6 bg-slate-50 border border-slate-100 rounded-2xl hover:border-slate-950 transition-all cursor-pointer flex items-center justify-between group shadow-sm">
                <div className="space-y-1 min-w-0">
                  <p className="text-sm font-black text-slate-950 uppercase truncate pr-4">{p.title}</p>
                  <p className="text-[9px] text-indigo-600 font-black uppercase tracking-widest truncate">{p.format} / {p.pillar}</p>
                </div>
                <div className="text-[8px] font-black text-slate-400 uppercase tracking-widest group-hover:text-slate-950 transition-colors shrink-0 px-3 py-1.5 border border-slate-200 rounded-lg group-hover:border-slate-950">VER</div>
              </div>
            )) : (
              <div className="py-20 text-center border-2 border-dashed border-slate-100 rounded-[2rem] bg-slate-50">
                <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">S/ ACCIONES</p>
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-5 bg-slate-950 p-6 sm:p-10 rounded-[2.5rem] text-white shadow-2xl space-y-10">
          <h3 className="text-[9px] font-black text-indigo-400 uppercase tracking-[0.4em] border-l-2 border-indigo-400 pl-3">AGENDA PRÓXIMA</h3>
          <div className="space-y-8">
            {upNext.length > 0 ? upNext.map((p) => (
              <div key={p.id} className="relative pl-8 border-l border-indigo-500/30 space-y-1 group cursor-pointer" onClick={() => onEditPiece(p)}>
                <div className="absolute left-[-4.5px] top-0 w-2 h-2 rounded-full bg-indigo-500 border-2 border-slate-950"></div>
                <p className="text-[8px] font-black text-indigo-400 uppercase tracking-widest opacity-60">{p.scheduledDate}</p>
                <p className="text-sm font-black text-white uppercase tracking-tight group-hover:text-indigo-400 transition-colors truncate">{p.title}</p>
              </div>
            )) : (
               <div className="py-8 text-center opacity-20 uppercase text-[9px] font-black tracking-widest">VACÍO</div>
            )}
          </div>
          <button onClick={onViewCalendar} className="w-full py-5 bg-white/5 border border-white/10 rounded-2xl text-[9px] font-black uppercase tracking-[0.3em] hover:bg-indigo-600 transition-all active:scale-95">
            CALENDARIO ESTRATÉGICO
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
