
import React, { useState } from 'react';
import { UserRole, BrandSettings } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  activeView: string;
  setActiveView: (view: string) => void;
  userRole: UserRole;
  toggleRole: () => void;
  onCreateNew: () => void;
  settings: BrandSettings;
}

const Layout: React.FC<LayoutProps> = ({ children, activeView, setActiveView, userRole, toggleRole, onCreateNew, settings }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'dashboard', label: 'DASHBOARD' },
    { id: 'calendar', label: 'CALENDARIO' },
    { id: 'campaigns', label: 'CAMPAÑAS' },
    { id: 'community', label: 'COMUNIDAD' },
    { id: 'analytics', label: 'MÉTRICAS' }
  ];

  const handleNavClick = (id: string) => {
    setActiveView(id);
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="flex h-full w-full overflow-hidden bg-[#F1F5F9] font-sans">
      {/* Mobile Sidebar Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-slate-950/40 backdrop-blur-sm z-[60] lg:hidden animate-in fade-in duration-300"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar - Más compacto y sin scrollbars visibles */}
      <aside className={`
        fixed inset-y-0 left-0 w-64 sm:w-72 bg-slate-950 text-white flex flex-col z-[70] transition-transform duration-500 ease-out lg:relative lg:translate-x-0
        ${isMobileMenuOpen ? 'translate-x-0 shadow-[20px_0_60px_-15px_rgba(0,0,0,0.5)]' : '-translate-x-full'}
      `}>
        <div className="p-8 sm:p-10 border-b border-white/5">
          <h1 className="text-xl sm:text-2xl font-black text-white tracking-tighter uppercase leading-tight truncate">{settings.name}</h1>
          <p className="text-[9px] font-black text-indigo-400 mt-2 tracking-[0.3em] uppercase opacity-80">
            {settings.businessCategory}
          </p>
        </div>
        
        <nav className="flex-1 p-4 sm:p-6 space-y-2 overflow-y-auto no-scrollbar">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`w-full flex items-center px-6 py-4 rounded-xl transition-all text-[10px] font-black tracking-[0.2em] relative ${
                activeView === item.id 
                ? 'bg-white text-slate-950 shadow-xl scale-[1.02]' 
                : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-6 border-t border-white/5 bg-slate-950">
          <div className="bg-white/5 rounded-2xl p-6 border border-white/10 text-center space-y-3">
            <p className="text-[8px] font-black text-slate-500 uppercase tracking-widest">NIVEL</p>
            <p className="text-[10px] font-black uppercase text-white tracking-tighter truncate">
              {userRole === UserRole.OWNER ? 'ADMIN' : 'EDITOR'}
            </p>
            <button onClick={toggleRole} className="w-full text-[8px] border border-white/20 px-3 py-2.5 rounded-lg text-white font-black tracking-widest hover:border-indigo-400 transition-all uppercase active:scale-95">
              CAMBIAR
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col overflow-hidden w-full relative">
        <header className="h-20 sm:h-24 bg-white border-b border-slate-200 flex items-center justify-between px-6 sm:px-10 lg:px-16 z-50 shrink-0">
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => setIsMobileMenuOpen(true)}
              className="lg:hidden p-2 text-slate-950 hover:bg-slate-50 rounded-lg transition-all"
            >
              <div className="space-y-1.2 w-5 flex flex-col gap-1">
                <div className="w-full h-[2px] bg-slate-950"></div>
                <div className="w-full h-[2px] bg-slate-950"></div>
                <div className="w-full h-[2px] bg-slate-950"></div>
              </div>
            </button>
            <div className="hidden sm:flex items-center space-x-3">
              <div className="w-2.5 h-2.5 rounded-full bg-indigo-600 shadow-lg shadow-indigo-200"></div>
              <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-950 truncate max-w-[200px]">
                OS / {activeView}
              </h2>
            </div>
          </div>
          
          <button 
            className="bg-slate-950 text-white px-6 sm:px-10 py-3.5 sm:py-5 rounded-xl sm:rounded-2xl font-black text-[9px] sm:text-[11px] uppercase tracking-[0.3em] hover:bg-indigo-600 transition-all shadow-xl active:scale-95 shrink-0" 
            onClick={onCreateNew}
          >
            NUEVO
          </button>
        </header>

        <div className="flex-1 overflow-y-auto no-scrollbar p-5 sm:p-10 lg:p-16 w-full max-w-[100vw]">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;
