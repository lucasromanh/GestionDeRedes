
import React, { useState, useRef, useEffect } from 'react';
import { ContentFormat, ContentStatus, BrandSettings, UserRole, ContentPiece } from '../types';
import { generateContentCopy, checkCompliance, generateImageForContent } from '../services/gemini';
import ComplianceBadge from '../components/ComplianceBadge';
import SocialPreview from '../components/SocialPreview';

interface EditorProps {
  settings: BrandSettings;
  userRole: UserRole;
  initialPiece?: ContentPiece | null;
  onSave: (piece: ContentPiece) => void;
}

const Editor: React.FC<EditorProps> = ({ settings, userRole, initialPiece, onSave }) => {
  const [format, setFormat] = useState<ContentFormat>(initialPiece?.format || ContentFormat.POST);
  const [pillar, setPillar] = useState<string>(initialPiece?.pillar || settings.pillars[0]);
  const [topic, setTopic] = useState(initialPiece?.title || '');
  const [copy, setCopy] = useState(initialPiece?.copy || '');
  const [script, setScript] = useState(initialPiece?.script || '');
  const [hashtags, setHashtags] = useState<string[]>(initialPiece?.hashtags || []);
  const [scheduledDate, setScheduledDate] = useState(initialPiece?.scheduledDate || new Date().toISOString().split('T')[0]);
  
  const [isGenerating, setIsGenerating] = useState(false);
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);
  const [complianceResult, setComplianceResult] = useState<any>(null);
  
  const [imagePreview, setImagePreview] = useState<string | null>(initialPiece?.imagePreview || null);
  const [assetBase64, setAssetBase64] = useState<string | null>(null);
  const [assetMimeType, setAssetMimeType] = useState<string | null>(initialPiece?.assetMimeType || null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!settings.pillars.includes(pillar)) {
      setPillar(settings.pillars[0]);
    }
  }, [settings]);

  const contactInfo = `\n\n📍 ${settings.address}\n📱 WhatsApp: ${settings.whatsapp}`;

  const handleGenerate = async () => {
    if (!topic) return alert('Ingresa un tema.');
    setIsGenerating(true);
    try {
      const assetData = assetBase64 ? { data: assetBase64, mimeType: assetMimeType || 'image/jpeg' } : undefined;
      const result = await generateContentCopy(format, pillar, topic, settings, assetData);
      const combinedCopy = `${result.medium}${contactInfo}\n\n${result.hashtags.join(' ')}`;
      setCopy(combinedCopy);
      setHashtags(result.hashtags);
      if (format === ContentFormat.REEL) setScript(result.script || '');
      const comp = await checkCompliance(combinedCopy, settings);
      setComplianceResult(comp);
    } catch (e: any) {
      alert(`Error en IA. Intenta de nuevo.`);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleGenerateImage = async () => {
    if (!topic) return alert('Define un tema primero.');
    setIsGeneratingImage(true);
    try {
      const imageUrl = await generateImageForContent(topic, settings, format);
      setImagePreview(imageUrl);
      setAssetBase64(imageUrl);
      setAssetMimeType("image/png");
    } catch (e) {
      alert("Error generando imagen.");
    } finally {
      setIsGeneratingImage(false);
    }
  };

  const handleAssetUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setImagePreview(url);
      setAssetMimeType(file.type);
      const reader = new FileReader();
      reader.onloadend = () => setAssetBase64(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveAsset = (e: React.MouseEvent) => {
    e.stopPropagation();
    setImagePreview(null);
    setAssetBase64(null);
    setAssetMimeType(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleAction = (status: ContentStatus) => {
    if (!topic) return alert('Ingresa un tema.');
    onSave({
      id: initialPiece?.id || Date.now().toString(),
      brandId: settings.id,
      title: topic, format, pillar, status, copy, hashtags, cta: 'Consultar', assets: [],
      imagePreview: imagePreview || undefined,
      assetMimeType: assetMimeType || undefined,
      script: script || undefined,
      complianceFlags: complianceResult?.risks || [],
      scheduledDate: scheduledDate,
    });
  };

  const cardClasses = "bg-white p-6 sm:p-8 rounded-[1.5rem] sm:rounded-[2.5rem] border border-slate-200 shadow-md";

  return (
    <div className="max-w-[1200px] mx-auto space-y-6 sm:space-y-10 pb-20 font-sans">
      {/* Header Compacto */}
      <div className={`${cardClasses} flex flex-col sm:flex-row items-center justify-between gap-4`}>
        <div className="text-center sm:text-left">
          <h2 className="text-lg sm:text-xl font-black text-slate-950 uppercase tracking-tight">MESA DE TRABAJO</h2>
          <p className="text-[9px] font-black uppercase tracking-[0.3em] text-indigo-600 mt-1">{settings.name}</p>
        </div>
        {complianceResult && <ComplianceBadge score={complianceResult.isCompliant ? 'safe' : 'warning'} />}
      </div>

      <div className="flex flex-col lg:grid lg:grid-cols-12 gap-6 sm:gap-10 items-start">
        {/* Editor Form */}
        <div className="w-full lg:col-span-7 xl:col-span-8 space-y-6 sm:space-y-8 order-2 lg:order-1">
          <div className={cardClasses}>
            <div className="space-y-6">
              <label className="block text-[9px] font-black uppercase text-slate-950 tracking-[0.3em] border-l-2 border-indigo-600 pl-3">01. PILAR ESTRATÉGICO</label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {settings.pillars.map(p => (
                  <button
                    key={p}
                    onClick={() => setPillar(p)}
                    className={`py-3 px-2 rounded-xl border transition-all font-black text-[9px] uppercase tracking-tighter text-center truncate ${
                      pillar === p 
                      ? 'bg-slate-950 border-slate-950 text-white shadow-lg scale-105 z-10' 
                      : 'bg-slate-50 border-slate-100 text-slate-500'
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="space-y-2">
                <label className="block text-[9px] font-black uppercase text-slate-950 tracking-[0.3em]">02. FORMATO</label>
                <select 
                  value={format} 
                  onChange={e => setFormat(e.target.value as ContentFormat)}
                  className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl font-black text-[10px] uppercase outline-none focus:border-indigo-600 transition-all text-slate-950"
                >
                  {Object.values(ContentFormat).map(f => <option key={f} value={f}>{f}</option>)}
                </select>
              </div>
               <div className="space-y-2">
                <label className="block text-[9px] font-black uppercase text-slate-950 tracking-[0.3em]">03. TEMA</label>
                <input 
                  type="text" 
                  value={topic} 
                  onChange={e => setTopic(e.target.value)} 
                  placeholder="Ej: Promo Verano..."
                  className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl outline-none font-black text-slate-950 text-[10px] uppercase tracking-wider focus:border-indigo-600 transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="block text-[9px] font-black uppercase text-slate-950 tracking-[0.3em]">04. FECHA CALENDARIO</label>
                <input 
                  type="date" 
                  value={scheduledDate} 
                  onChange={e => setScheduledDate(e.target.value)} 
                  className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl outline-none font-black text-slate-950 text-[10px] uppercase focus:border-indigo-600 transition-all"
                />
              </div>
            </div>
          </div>

          {/* Multimedia */}
          <div className={cardClasses}>
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-black text-slate-950 uppercase text-[9px] tracking-[0.3em]">05. ASSET VISUAL</h3>
              <button 
                onClick={handleGenerateImage}
                disabled={isGeneratingImage || !topic}
                className="text-[8px] font-black bg-indigo-600 text-white px-5 py-2.5 rounded-xl border-b-4 border-indigo-800 hover:brightness-110 transition-all disabled:opacity-30 active:translate-y-1 active:border-b-0"
              >
                {isGeneratingImage ? 'GENERANDO...' : 'GENERAR IMAGEN IA ✨'}
              </button>
            </div>

            <div 
              onClick={() => !isGeneratingImage && fileInputRef.current?.click()}
              className="relative cursor-pointer w-full aspect-video bg-slate-50 border-2 border-dashed border-slate-200 rounded-2xl flex flex-col items-center justify-center overflow-hidden hover:border-indigo-400 transition-all group"
            >
              {isGeneratingImage && (
                <div className="absolute inset-0 z-10 bg-white/90 backdrop-blur-sm flex flex-col items-center justify-center">
                  <div className="w-8 h-8 border-3 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
                </div>
              )}
              
              {imagePreview ? (
                <>
                  <button 
                    onClick={handleRemoveAsset}
                    className="absolute top-4 right-4 z-20 bg-rose-600 text-white w-10 h-10 rounded-full flex items-center justify-center shadow-lg hover:bg-rose-700 transition-all scale-0 group-hover:scale-100 font-black text-xl"
                    title="Eliminar asset"
                  >
                    &times;
                  </button>
                  {assetMimeType?.startsWith('video/') ? (
                    <video src={imagePreview} className="w-full h-full object-cover" autoPlay loop muted playsInline />
                  ) : (
                    <img src={imagePreview} className="w-full h-full object-cover" alt="Preview" />
                  )}
                </>
              ) : (
                <div className="text-center space-y-2 opacity-40">
                  <div className="text-2xl">📷</div>
                  <p className="font-black text-[8px] uppercase tracking-widest text-slate-950">SUBIR ASSET (FOTO/VIDEO)</p>
                </div>
              )}
              <input type="file" ref={fileInputRef} onChange={handleAssetUpload} className="hidden" accept="image/*,video/*" />
            </div>
          </div>

          <button 
            onClick={handleGenerate} 
            disabled={isGenerating}
            className="w-full bg-slate-950 text-white py-6 sm:py-8 rounded-2xl font-black text-[11px] uppercase tracking-[0.4em] hover:bg-indigo-600 transition-all shadow-xl disabled:opacity-50 active:scale-95"
          >
            {isGenerating ? 'IA ANALIZANDO...' : 'GENERAR COPY ESTRATÉGICO'}
          </button>

          {/* Copy Area */}
          <div className={cardClasses}>
             <label className="block text-[9px] font-black uppercase text-slate-950 mb-4 tracking-[0.3em]">COPY ESTRATÉGICO</label>
             <textarea 
                rows={8} 
                value={copy} 
                onChange={e => setCopy(e.target.value)} 
                className="w-full p-6 sm:p-8 bg-slate-50 border border-slate-100 rounded-2xl text-[12px] font-bold leading-relaxed text-slate-950 outline-none focus:bg-white focus:border-indigo-400 transition-all no-scrollbar" 
                placeholder="El contenido aparecerá aquí..."
             />
          </div>
        </div>

        {/* Preview Sidebar */}
        <div className="w-full lg:col-span-5 xl:col-span-4 order-1 lg:order-2 lg:sticky lg:top-10 space-y-6">
          <div className="bg-white p-5 sm:p-8 rounded-[2rem] border border-slate-200 shadow-2xl overflow-hidden">
            <SocialPreview 
              format={format} 
              image={imagePreview} 
              mimeType={assetMimeType} 
              copy={copy} 
              settings={settings} 
            />
            <div className="mt-8 flex flex-col gap-3">
              <button onClick={() => handleAction(ContentStatus.REVIEW)} className="w-full bg-indigo-600 text-white py-4.5 rounded-xl font-black uppercase tracking-[0.2em] text-[10px] hover:brightness-110 transition-all shadow-lg active:scale-95">
                ENVIAR A REVISIÓN
              </button>
              <button onClick={() => handleAction(ContentStatus.IDEA)} className="w-full bg-slate-50 text-slate-500 py-4 rounded-xl font-black uppercase tracking-[0.2em] text-[9px] border border-slate-200 hover:border-slate-400 transition-all">
                BORRADOR
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Editor;
