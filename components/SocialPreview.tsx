
import React, { useState } from 'react';
import { ContentFormat, BrandSettings } from '../types';

interface SocialPreviewProps {
  format: ContentFormat;
  image?: string | null;
  mimeType?: string | null;
  copy: string;
  settings: BrandSettings;
}

const SocialPreview: React.FC<SocialPreviewProps> = ({ format, image, mimeType, copy, settings }) => {
  const [showGuides, setShowGuides] = useState(true);
  const isVertical = format === ContentFormat.STORY || format === ContentFormat.REEL;
  const isVideo = mimeType?.startsWith('video/');

  return (
    <div className="w-full flex flex-col space-y-6 lg:space-y-8 font-sans">
      {/* Header de Control Responsivo */}
      <div className="bg-slate-100/80 border-2 border-slate-200 p-4 sm:p-5 rounded-[1.5rem] sm:rounded-[2rem] flex flex-col gap-4 shadow-sm">
        <div className="flex items-center justify-between w-full gap-2">
          <div className="flex items-center space-x-2 shrink-0">
            <div className={`w-2 h-2 rounded-full ${showGuides ? 'bg-indigo-600 animate-pulse' : 'bg-slate-400'}`}></div>
            <span className="text-[10px] font-black uppercase text-slate-950 tracking-[0.3em]">VISOR ESTRATÉGICO</span>
          </div>
          <button 
            onClick={() => setShowGuides(!showGuides)}
            className={`text-[9px] font-black px-4 py-2.5 rounded-xl uppercase tracking-widest border-2 transition-all flex items-center gap-2 ${
              showGuides 
              ? 'bg-indigo-600 border-indigo-700 text-white shadow-lg scale-105' 
              : 'bg-white border-slate-300 text-slate-950 hover:border-slate-950'
            }`}
          >
            <span className="hidden sm:inline">{showGuides ? 'GUÍAS ACTIVAS' : 'MOSTRAR MÁRGENES'}</span>
            <span className="sm:hidden">{showGuides ? 'GUÍAS ON' : 'MÁRGENES'}</span>
            <span>{showGuides ? '✅' : '📐'}</span>
          </button>
        </div>
        <div className="text-[9px] font-black text-slate-500 uppercase tracking-widest border-t border-slate-200 pt-3 text-center sm:text-left">
          MODO: {format.toUpperCase()}
        </div>
      </div>

      {/* Area de Previsualización */}
      <div className="relative w-full flex justify-center py-2 lg:py-6 overflow-hidden">
        {isVertical ? (
          <div className="relative w-full max-w-[280px] sm:max-w-[320px] aspect-[9/16] bg-slate-950 rounded-[3rem] lg:rounded-[4rem] overflow-hidden border-[12px] border-slate-950 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.6)] ring-4 ring-white shrink-0">
            {/* Asset Layer */}
            <div className="absolute inset-0 z-0">
              {image ? (
                isVideo ? (
                  <video src={image} className="w-full h-full object-cover" autoPlay loop muted playsInline />
                ) : (
                  <img src={image} className="w-full h-full object-cover" alt="Preview" />
                )
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-slate-900 text-slate-600 text-[10px] text-center p-10 uppercase font-black tracking-[0.3em] leading-loose">
                  ASSET<br/>REQUERIDO
                </div>
              )}
            </div>
            
            {/* UI Overlays (Like profile, caption) */}
            <div className="absolute top-10 left-5 right-5 flex items-center justify-between z-10 pointer-events-none">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md border-2 border-white/40 shadow-xl" />
                <div className="text-white text-[9px] font-black uppercase tracking-widest drop-shadow-lg truncate max-w-[120px]">{settings.name}</div>
              </div>
            </div>

            <div className="absolute bottom-12 left-5 right-12 text-white z-10 pointer-events-none">
              <p className="text-[11px] line-clamp-3 drop-shadow-[0_2px_10px_rgba(0,0,0,1)] font-black uppercase tracking-tight leading-relaxed">{copy || 'REDACTANDO CONTENIDO...'}</p>
            </div>

            {/* Safe Zone Guides Overlay - POTENCIADO */}
            {showGuides && (
              <div className="absolute inset-0 pointer-events-none z-30 transition-all duration-300">
                {/* Top Blocked Zone (Instagram Header / Story Bars) */}
                <div className="absolute top-0 w-full h-[15%] bg-rose-600/40 border-b-4 border-dashed border-rose-500 flex items-end justify-center pb-4 backdrop-blur-[1px]">
                  <span className="text-white text-[8px] font-black uppercase tracking-[0.2em] bg-rose-700 px-3 py-1 rounded shadow-2xl border border-rose-400">CABECERA BLOQUEADA</span>
                </div>
                
                {/* Bottom Blocked Zone (Captions / UI Elements) */}
                <div className="absolute bottom-0 w-full h-[32%] bg-rose-600/40 border-t-4 border-dashed border-rose-500 flex items-start justify-center pt-4 backdrop-blur-[1px]">
                  <span className="text-white text-[8px] font-black uppercase tracking-[0.2em] bg-rose-700 px-3 py-1 rounded shadow-2xl border border-rose-400">INTERFAZ BLOQUEADA</span>
                </div>
                
                {/* Green Safe Zone Rect */}
                <div className="absolute inset-x-4 top-[15%] bottom-[32%] border-4 border-emerald-500/60 rounded-[1.5rem] flex items-center justify-center">
                  <div className="bg-emerald-600/95 text-white text-[9px] font-black uppercase tracking-[0.4em] px-6 py-3 rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.3)] border-2 border-emerald-400 backdrop-blur-sm scale-90 sm:scale-100">
                    ZONA SEGURA ✅
                  </div>
                </div>
              </div>
            )}
          </div>
        ) : (
          /* PREVIEW CUADRADA (POST) */
          <div className="w-full max-w-[360px] sm:max-w-[420px] bg-white rounded-[2.5rem] border-2 border-slate-200 shadow-2xl mx-auto overflow-hidden ring-4 ring-slate-50 shrink-0">
            <div className="p-4 sm:p-6 flex items-center justify-between border-b-2 border-slate-100 bg-slate-50/50">
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 rounded-xl bg-slate-950 flex items-center justify-center text-[10px] font-black text-white shrink-0">PRO</div>
                <div className="min-w-0">
                  <p className="text-[11px] font-black text-slate-950 uppercase tracking-widest truncate">{settings.name}</p>
                  <p className="text-[8px] text-slate-500 font-black uppercase tracking-widest truncate">{settings.city}</p>
                </div>
              </div>
            </div>
            <div className="aspect-square bg-slate-100 flex items-center justify-center relative border-b-2 border-slate-100 overflow-hidden">
              {image ? (
                isVideo ? (
                  <video src={image} className="w-full h-full object-cover" autoPlay loop muted playsInline />
                ) : (
                  <img src={image} className="w-full h-full object-cover" alt="Post" />
                )
              ) : (
                <span className="text-slate-400 text-[10px] font-black uppercase tracking-[0.3em]">ASSET PENDIENTE</span>
              )}
              
              {showGuides && (
                <div className="absolute inset-0 border-4 border-emerald-500/40 pointer-events-none z-10 flex items-center justify-center">
                  <span className="bg-emerald-600/90 text-white text-[8px] font-black uppercase tracking-widest px-3 py-1.5 rounded-lg border border-emerald-400">1:1 SAFE</span>
                </div>
              )}
            </div>
            <div className="p-6 sm:p-8 space-y-4">
              <div className="flex space-x-5 text-[8px] font-black uppercase tracking-widest text-slate-950 opacity-40">
                <span>LIKE</span><span>COMMENT</span><span>SHARE</span>
              </div>
              <div className="text-[11px] leading-relaxed text-slate-950">
                <span className="font-black mr-2 text-indigo-900">{settings.name}</span>
                <span className="font-medium text-slate-800">{copy || 'Esperando copy...'}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SocialPreview;
