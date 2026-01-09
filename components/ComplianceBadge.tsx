
import React from 'react';

interface ComplianceBadgeProps {
  score: 'safe' | 'warning' | 'blocked';
  message?: string;
}

const ComplianceBadge: React.FC<ComplianceBadgeProps> = ({ score, message }) => {
  const config = {
    safe: { bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-100', icon: '✅', label: 'CONTENIDO SEGURO' },
    warning: { bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-100', icon: '⚠️', label: 'REVISIÓN RECOMENDADA' },
    blocked: { bg: 'bg-rose-50', text: 'text-rose-700', border: 'border-rose-100', icon: '🚫', label: 'ACCESIBILIDAD RESTRINGIDA' }
  };

  const { bg, text, border, icon, label } = config[score];

  return (
    <div className={`${bg} ${text} ${border} border px-4 py-2 rounded-xl text-[8px] lg:text-[9px] font-black flex items-center space-x-2 inline-flex uppercase tracking-widest shadow-sm`}>
      <span>{icon}</span>
      <span>{label}</span>
      {message && <span className="ml-2 border-l border-current/20 pl-2 opacity-70">{message}</span>}
    </div>
  );
};

export default ComplianceBadge;
