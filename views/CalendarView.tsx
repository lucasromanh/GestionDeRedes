
import React, { useState } from 'react';
import { ContentPiece, ContentStatus, BrandSettings } from '../types';

interface CalendarViewProps {
  pieces: ContentPiece[];
  onEditPiece: (piece: ContentPiece) => void;
  campaignFilter?: string | null;
  onClearFilter?: () => void;
  settings: BrandSettings;
}

const CalendarView: React.FC<CalendarViewProps> = ({ pieces, onEditPiece, campaignFilter, onClearFilter, settings }) => {
  const [viewDate, setViewDate] = useState(new Date(2026, 0, 1)); 

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();

  const monthNames = [
    "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
    "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"
  ];

  const firstDayOfMonth = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const paddingCells = Array.from({ length: firstDayOfMonth }, (_, i) => i);
  const weekDays = ['D', 'L', 'M', 'X', 'J', 'V', 'S'];

  const handlePrevMonth = () => setViewDate(new Date(year, month - 1, 1));
  const handleNextMonth = () => setViewDate(new Date(year, month + 1, 1));

  const getStatusStyles = (status: ContentStatus) => {
    switch (status) {
      case ContentStatus.APPROVED:
        return 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100';
      case ContentStatus.REVIEW:
        return 'bg-amber-50 text-amber-800 border-amber-200 hover:bg-amber-100';
      case ContentStatus.IDEA:
        return 'bg-slate-50 text-slate-600 border-slate-200';
      case ContentStatus.SCHEDULED:
        return 'bg-blue-50 text-blue-800 border-blue-200 hover:bg-blue-100';
      case ContentStatus.PUBLISHED:
        return 'bg-slate-900 text-white border-slate-900 opacity-90';
      default:
        return 'bg-slate-50 text-slate-600 border-slate-100';
    }
  };

  const filteredPieces = campaignFilter 
    ? pieces.filter(p => p.campaignId === campaignFilter)
    : pieces;

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-10">
      {campaignFilter && (
        <div className="bg-emerald-600 p-4 rounded-2xl flex flex-col sm:flex-row justify-between items-center gap-4 shadow-xl shadow-emerald-200">
          <div className="flex items-center space-x-3">
            <span className="text-xl">🎯</span>
            <span className="text-[10px] font-black text-white uppercase tracking-widest">Enfoque en Campaña Seleccionada</span>
          </div>
          <button 
            onClick={onClearFilter}
            className="w-full sm:w-auto text-[9px] font-black text-emerald-600 uppercase tracking-widest bg-white px-5 py-2.5 rounded-xl shadow-sm hover:bg-emerald-50 transition active:scale-95"
          >
            Limpiar Filtro
          </button>
        </div>
      )}

      <div className="bg-white rounded-[2rem] lg:rounded-[2.5rem] shadow-2xl border border-slate-100 overflow-hidden">
        {/* Calendar Header */}
        <div className="p-6 lg:p-10 bg-slate-900 text-white flex flex-col lg:flex-row justify-between items-center gap-8">
          <div className="flex items-center space-x-4 sm:space-x-6 text-center lg:text-left">
            <div className="hidden sm:flex bg-emerald-500 w-12 h-12 lg:w-14 lg:h-14 items-center justify-center rounded-2xl shadow-lg shadow-emerald-500/20">
              <span className="text-xl">📅</span>
            </div>
            <div className="flex flex-col items-center lg:items-start">
              <h2 className="text-xl lg:text-2xl font-black tracking-tight">{monthNames[month]} {year}</h2>
              <p className="text-slate-400 text-[8px] sm:text-[9px] font-black uppercase tracking-[0.2em] mt-1">
                {settings.name} / ESTRATEGIA
              </p>
            </div>
          </div>
          <div className="flex bg-slate-800/50 p-1.5 rounded-2xl border border-slate-700 w-full lg:w-auto">
            <button onClick={handlePrevMonth} className="flex-1 lg:flex-none px-4 py-2.5 hover:bg-slate-700 rounded-xl text-lg font-bold transition-all">←</button>
            <button onClick={() => setViewDate(new Date(2026, 0, 1))} className="flex-1 lg:flex-none px-4 py-2.5 hover:bg-emerald-600 rounded-xl text-[8px] font-black uppercase tracking-widest transition-all">Hoy</button>
            <button onClick={handleNextMonth} className="flex-1 lg:flex-none px-4 py-2.5 hover:bg-slate-700 rounded-xl text-lg font-bold transition-all">→</button>
          </div>
        </div>
        
        {/* Mobile Swipe Notice */}
        <div className="lg:hidden bg-slate-50 p-2 text-center text-[7px] font-black text-slate-400 uppercase tracking-widest border-b">
          DESLIZA HACIA LOS LADOS PARA VER LA SEMANA COMPLETA ↔️
        </div>

        {/* Calendar Grid Container */}
        <div className="overflow-x-auto no-scrollbar">
          <div className="min-w-[500px] lg:min-w-0">
            {/* Week Day Labels */}
            <div className="grid grid-cols-7 border-b border-slate-50 bg-slate-50/50">
              {weekDays.map(d => (
                <div key={d} className="py-4 text-center text-[9px] font-black text-slate-400 uppercase tracking-[0.3em]">{d}</div>
              ))}
            </div>

            {/* Grid Days */}
            <div className="grid grid-cols-7">
              {paddingCells.map(cell => (
                <div key={`pad-${cell}`} className="aspect-square border-r border-b border-slate-50 bg-slate-50/10"></div>
              ))}
              
              {days.map(day => {
                const dateStr = `${year}-${(month + 1).toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`;
                const dayPieces = filteredPieces.filter(p => p.scheduledDate && p.scheduledDate.startsWith(dateStr));
                const isToday = day === 8 && month === 0 && year === 2026; 

                return (
                  <div key={day} className="min-h-[90px] lg:min-h-[140px] aspect-square p-1 lg:p-2 border-r border-b border-slate-50 transition-all hover:bg-slate-50 group relative overflow-y-auto no-scrollbar">
                    <div className="flex justify-between items-start mb-1 lg:mb-2">
                      <span className={`text-[8px] lg:text-[10px] font-black w-5 h-5 lg:w-7 lg:h-7 flex items-center justify-center rounded-lg lg:rounded-xl transition-all ${
                        isToday ? 'bg-emerald-600 text-white shadow-lg' : 'text-slate-300 group-hover:text-slate-950'
                      }`}>
                        {day}
                      </span>
                      {dayPieces.length > 0 && <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 lg:hidden"></div>}
                    </div>
                    
                    <div className="space-y-1">
                      {dayPieces.map(p => (
                        <div 
                          key={p.id} 
                          onClick={() => onEditPiece(p)}
                          className={`text-[6px] lg:text-[8px] leading-tight p-1 lg:p-2 rounded-md lg:rounded-lg font-bold border cursor-pointer transition-all hover:scale-105 active:scale-95 ${getStatusStyles(p.status)}`}
                        >
                          <div className="line-clamp-2 uppercase tracking-tighter font-black">{p.title}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CalendarView;
