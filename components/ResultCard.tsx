
import React, { useMemo, useState } from 'react';
import { UserProfile, PredictionResult } from '../types';
import { QRCodeCanvas } from 'qrcode.react';
import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';
import ReactMarkdown from 'react-markdown';

interface ResultCardProps {
  profile: UserProfile;
  prediction: PredictionResult;
  onReset: () => void;
}

const ResultCard: React.FC<ResultCardProps> = ({ profile, prediction, onReset }) => {
  const [isGenerating, setIsGenerating] = useState(false);

  const shareUrl = useMemo(() => {
    const params = new URLSearchParams();
    params.set('share', 'true');
    params.set('name', profile.name);
    params.set('title', prediction.futureTitle);
    params.set('mission', prediction.mission);
    params.set('bio', prediction.bio);
    params.set('degree', profile.degree);
    return `${window.location.origin}${window.location.pathname}?${params.toString()}`;
  }, [profile, prediction]);

  const handleDownloadPDF = async () => {
    const element = document.getElementById('credential-card');
    if (!element) return;

    setIsGenerating(true);
    // Disable flicker for a clean capture
    element.classList.remove('hologram-flicker');
    
    try {
      // Ensure images are loaded
      const images = element.getElementsByTagName('img');
      await Promise.all(Array.from(images).map(img => {
        if (img.complete) return Promise.resolve();
        return new Promise((resolve) => {
          img.onload = resolve;
          img.onerror = resolve;
        });
      }));

      // Force a specific width for capture to ensure consistent layout
      const originalWidth = element.style.width;
      element.style.width = '450px'; 

      const canvas = await html2canvas(element, {
        scale: 3,
        backgroundColor: '#050505',
        logging: false,
        useCORS: true,
        allowTaint: true,
        imageTimeout: 15000,
        onclone: (clonedDoc) => {
          const clonedElement = clonedDoc.getElementById('credential-card');
          if (clonedElement) {
            clonedElement.style.display = 'block';
          }
        }
      });
      
      element.style.width = originalWidth;

      const imgWidth = canvas.width / 3;
      const imgHeight = canvas.height / 3;
      
      const pdf = new jsPDF({
        orientation: imgHeight > imgWidth ? 'portrait' : 'landscape',
        unit: 'px',
        format: [imgWidth, imgHeight]
      });

      pdf.addImage(canvas.toDataURL('image/png', 1.0), 'PNG', 0, 0, imgWidth, imgHeight);
      pdf.save(`Destino_${profile.name.replace(/\s+/g, '_')}.pdf`);
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Error al generar el PDF. Inténtalo de nuevo.');
    } finally {
      element.classList.add('hologram-flicker');
      setIsGenerating(false);
    }
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareUrl);
    alert('¡Enlace copiado al portapapeles! Puedes compartirlo por WhatsApp o redes sociales.');
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Top Action Bar (Mobile friendly) */}
      <div className="flex justify-between items-center no-print bg-zinc-900/50 p-3 rounded-lg border border-green-500/20">
        <span className="text-[10px] font-orbitron text-green-500 uppercase tracking-widest">Resultado Generado</span>
        <div className="flex gap-2">
          <button 
            onClick={handleCopyLink}
            className="p-2 bg-zinc-800 rounded-md hover:bg-zinc-700 text-green-500 transition-colors"
            title="Copiar enlace"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 100-2.684 3 3 0 000 2.684zm0 9a3 3 0 100-2.684 3 3 0 000 2.684z" />
            </svg>
          </button>
          <button 
            onClick={handleDownloadPDF}
            disabled={isGenerating}
            className="px-3 py-1 bg-green-600 text-black text-[10px] font-bold rounded hover:bg-green-400 transition-colors uppercase"
          >
            {isGenerating ? '...' : 'PDF'}
          </button>
        </div>
      </div>

      {/* The Credential / Card */}
      <div 
        id="credential-card"
        className="relative bg-zinc-900/80 border-2 border-green-500 rounded-2xl overflow-hidden shadow-[0_0_30px_rgba(0,255,65,0.2)] hologram-flicker print:shadow-none print:border-black"
      >
        {/* Background Patterns */}
        <div className="absolute inset-0 pointer-events-none opacity-5">
          <div className="absolute top-0 left-0 w-full h-full bg-[repeating-linear-gradient(45deg,_transparent,_transparent_10px,_#00ff41_10px,_#00ff41_11px)]"></div>
        </div>

        {/* Header */}
        <div className="bg-green-500 p-3 flex justify-between items-center print:bg-black print:text-white">
          <span className="font-orbitron font-bold text-black text-xs tracking-tighter">FUTURE GEN - CREDENTIAL ID</span>
          <div className="flex space-x-1">
            <div className="w-2 h-2 bg-black rounded-full"></div>
            <div className="w-2 h-2 bg-black rounded-full"></div>
            <div className="w-2 h-2 bg-black rounded-full"></div>
          </div>
        </div>

        <div className="p-6 md:p-8 flex flex-col md:flex-row gap-6">
          {/* Photo Section */}
          <div className="w-full md:w-1/3 flex flex-col items-center">
            <div className="w-32 h-32 md:w-40 md:h-40 border-2 border-green-400 p-1 rounded-sm bg-black overflow-hidden relative group">
               {profile.photo ? (
                 <img 
                   src={profile.photo} 
                   className="w-full h-full object-cover grayscale contrast-125" 
                   alt="User face" 
                   crossOrigin="anonymous"
                 />
               ) : (
                 <div className="w-full h-full bg-zinc-800 animate-pulse"></div>
               )}
               <div className="absolute inset-0 bg-gradient-to-t from-green-500/20 to-transparent pointer-events-none"></div>
            </div>
            <div className="mt-4 text-[8px] text-green-500 font-mono tracking-widest opacity-70">
              HASH: {Math.random().toString(36).substring(7).toUpperCase()}
            </div>
          </div>

          {/* Info Section */}
          <div className="flex-1 space-y-4">
            <div>
              <label className="text-[10px] text-green-500 uppercase opacity-50 block">Sujeto / Nombre</label>
              <h3 className="text-xl font-orbitron font-bold text-white uppercase">{profile.name}</h3>
            </div>

            <div>
              <label className="text-[10px] text-green-500 uppercase opacity-50 block">Cargo Asignado (2029-2045)</label>
              <h4 className="text-lg font-bold text-purple-400 neon-text-purple leading-tight">{prediction.futureTitle}</h4>
            </div>

            <div className="py-2 border-y border-green-500/20">
               <div className="text-xs text-green-300 italic font-light leading-relaxed markdown-bio">
                 <ReactMarkdown>{prediction.bio}</ReactMarkdown>
               </div>
            </div>

            <div className="text-[10px] text-green-600 font-mono uppercase mt-auto pt-4">
              <span className="block leading-tight mb-2">{prediction.mission}</span>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-green-500/20 pt-2">
                <div className="flex items-center gap-1">
                  <span className="opacity-50">NIVEL_FP:</span>
                  <span className="text-green-400 font-bold">{profile.degree}</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="opacity-50">STATUS:</span>
                  <span className="text-purple-400">ACTIVE_AGENT</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* QR Section / Footer info */}
        <div className="px-6 py-8 bg-black/60 flex flex-col items-center text-center border-t border-green-500/30 gap-6">
          <div className="bg-white p-3 rounded-xl shadow-[0_0_25px_rgba(0,255,65,0.4)]">
            <QRCodeCanvas 
              value={shareUrl} 
              size={180}
              level="H"
              includeMargin={true}
            />
          </div>
          <div className="space-y-2">
            <h5 className="text-white font-orbitron font-bold text-sm tracking-widest">ACCESO MÓVIL AUTORIZADO</h5>
            <p className="text-[10px] text-green-400 font-mono leading-relaxed max-w-[280px] mx-auto">
              ESCANEA ESTE CÓDIGO PARA DESCARGAR TU CREDENCIAL OFICIAL Y ACCEDER A TU EXPEDIENTE DIGITAL.
            </p>
            <div className="pt-2 text-[8px] text-green-900 font-mono opacity-50">
              ID_REF: {Math.random().toString(36).substring(7).toUpperCase()} // VERIFICACIÓN BIOMÉTRICA OK
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col gap-4 pt-6 no-print">
        <button
          onClick={handleDownloadPDF}
          disabled={isGenerating}
          className="w-full py-5 bg-green-500 text-black font-orbitron font-bold rounded-xl hover:bg-green-400 transition-all flex items-center justify-center gap-3 shadow-[0_0_30px_rgba(34,197,94,0.4)] disabled:opacity-50 text-lg"
        >
          {isGenerating ? (
            <div className="w-6 h-6 border-3 border-black border-t-transparent rounded-full animate-spin"></div>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
          )}
          {isGenerating ? 'GENERANDO ARCHIVO...' : 'DESCARGAR MI DESTINO (PDF)'}
        </button>
        
        <div className="flex flex-col sm:flex-row gap-4">
          <button
            onClick={handleCopyLink}
            className="flex-1 py-4 bg-zinc-800 text-green-500 font-orbitron font-bold rounded-lg border border-green-500/20 hover:bg-zinc-700 transition-all flex items-center justify-center gap-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 100-2.684 3 3 0 000 2.684zm0 9a3 3 0 100-2.684 3 3 0 000 2.684z" />
            </svg>
            COMPARTIR ENLACE
          </button>
          <button
            onClick={onReset}
            className="flex-1 py-4 bg-zinc-900 text-zinc-500 font-orbitron font-bold rounded-lg border border-zinc-800 hover:bg-zinc-800 transition-all"
          >
            REPETIR ESCANEO
          </button>
        </div>
      </div>

      {/* APK Instructions (Hidden on print) */}
      <div className="mt-12 bg-zinc-900 p-6 rounded-lg border border-zinc-800 text-xs text-zinc-500 leading-relaxed no-print">
        <h5 className="font-bold text-zinc-400 mb-2 uppercase">💡 NOTA PARA EL ADMINISTRADOR:</h5>
        <p>Para usar esta app en una tablet/móvil en la feria sin conexión a internet permanente o como app instalable:</p>
        <ul className="list-disc pl-4 mt-2 space-y-1">
          <li>Usa <strong>WebIntoApp.com</strong> para convertir este sitio web en un archivo APK.</li>
          <li>Asegúrate de conceder permisos de cámara en la configuración de la app generada.</li>
          <li>Puedes habilitar el "Modo Kiosco" para que la app ocupe toda la pantalla y no se pueda cerrar.</li>
        </ul>
      </div>
    </div>
  );
};

export default ResultCard;
