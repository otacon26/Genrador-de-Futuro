
import React, { useState, useRef, useEffect } from 'react';
import { Degree, Hobby, UserProfile } from '../types';

interface ScannerScreenProps {
  onComplete: (data: UserProfile) => void;
  isLoading: boolean;
}

const ScannerScreen: React.FC<ScannerScreenProps> = ({ onComplete, isLoading }) => {
  const [name, setName] = useState('');
  const [degree, setDegree] = useState<Degree>(Degree.DAM);
  const [selectedHobbies, setSelectedHobbies] = useState<Hobby[]>([]);
  const [photo, setPhoto] = useState<string | null>(null);
  const [isCapturing, setIsCapturing] = useState(false);
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!photo && !isLoading) {
      startCamera();
    }
    return () => stopCamera();
  }, [photo, isLoading]);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setIsCapturing(true);
      }
    } catch (err) {
      console.error("Camera error:", err);
      alert("No se pudo acceder a la cámara. Usando avatar por defecto.");
      setPhoto('https://picsum.photos/400/400?grayscale');
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
    }
    setIsCapturing(false);
  };

  const takePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const canvas = canvasRef.current;
      const video = videoRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        setPhoto(canvas.toDataURL('image/png'));
        stopCamera();
      }
    }
  };

  const toggleHobby = (hobby: Hobby) => {
    setSelectedHobbies(prev => 
      prev.includes(hobby) ? prev.filter(h => h !== hobby) : [...prev, hobby]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || selectedHobbies.length === 0 || !photo) {
      alert("Por favor, completa todos los campos y captura tu rostro.");
      return;
    }
    onComplete({ name, degree, hobbies: selectedHobbies, photo });
  };

  if (isLoading) {
    return (
      <div className="flex flex-col items-center space-y-6 animate-pulse">
        <div className="w-32 h-32 border-4 border-green-500 border-t-transparent rounded-full animate-spin"></div>
        <p className="font-orbitron text-xl text-green-500 neon-text-green">PROCESANDO ADN DIGITAL...</p>
        <p className="text-sm text-gray-400">Calculando variables de futuro en el nodo cuántico...</p>
      </div>
    );
  }

  return (
    <div className="bg-zinc-900/50 p-6 rounded-xl border border-green-500/30 backdrop-blur-sm shadow-2xl animate-fadeIn">
      <h2 className="text-2xl font-orbitron mb-6 text-green-400 border-b border-green-500/20 pb-2">CONFIGURACIÓN DE PERFIL</h2>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Camera Section */}
        <div className="relative">
          <label className="block text-xs uppercase tracking-tighter text-green-500 mb-2">Biometría Facial</label>
          <div className="relative w-full aspect-square max-w-[280px] mx-auto overflow-hidden bg-black rounded-lg border-2 border-green-500/50 group">
            {!photo ? (
              <>
                <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover grayscale brightness-75" />
                <div className="scan-line"></div>
                <div className="absolute inset-0 border-[20px] border-black/20 pointer-events-none"></div>
                <div className="absolute top-2 left-2 text-[8px] text-green-500 opacity-50">REC ● [00:45:21]</div>
                <button 
                  type="button"
                  onClick={takePhoto}
                  className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-green-600 hover:bg-green-400 text-black px-4 py-2 rounded-full font-bold text-xs uppercase transition-all"
                >
                  CAPTURAR ROSTRO
                </button>
              </>
            ) : (
              <div className="relative h-full">
                <img src={photo} className="w-full h-full object-cover grayscale" />
                <button 
                  type="button"
                  onClick={() => setPhoto(null)}
                  className="absolute top-2 right-2 bg-red-600/80 p-1 rounded-full text-white hover:bg-red-500 transition-colors"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
                <div className="absolute bottom-0 left-0 w-full bg-green-600/80 py-1 text-[10px] text-center text-black font-bold">ESCANEADO COMPLETADO</div>
              </div>
            )}
          </div>
          <canvas ref={canvasRef} className="hidden" />
        </div>

        {/* Inputs */}
        <div className="space-y-4">
          <div>
            <label className="block text-[10px] uppercase text-green-500 mb-1">Nombre de Agente</label>
            <input 
              type="text" 
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-black border border-green-500/40 p-2 rounded text-green-300 focus:outline-none focus:border-green-400 placeholder-green-900 transition-all"
              placeholder="Ej. Alex Vance"
            />
          </div>

          <div>
            <label className="block text-[10px] uppercase text-green-500 mb-1">Ciclo de interés</label>
            <select 
              value={degree}
              onChange={(e) => setDegree(e.target.value as Degree)}
              className="w-full bg-black border border-green-500/40 p-2 rounded text-green-300 focus:outline-none focus:border-green-400 transition-all"
            >
              <option value={Degree.DAM}>{Degree.DAM}</option>
              <option value={Degree.DEVOPS}>{Degree.DEVOPS}</option>
              <option value={Degree.SISTEMAS}>{Degree.SISTEMAS}</option>
              <option value={Degree.CIBER}>{Degree.CIBER}</option>
            </select>
          </div>

          <div>
            <label className="block text-[10px] uppercase text-green-500 mb-2">Intereses y Afinidades</label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {Object.values(Hobby).map((hobby) => (
                <button
                  key={hobby}
                  type="button"
                  onClick={() => toggleHobby(hobby)}
                  className={`text-[9px] p-2 border rounded transition-all leading-tight h-10 flex items-center justify-center text-center ${
                    selectedHobbies.includes(hobby) 
                    ? 'bg-green-600 border-green-400 text-black font-bold' 
                    : 'bg-black border-green-900 text-green-700 hover:border-green-600'
                  }`}
                >
                  {hobby}
                </button>
              ))}
            </div>
          </div>
        </div>

        <button
          type="submit"
          disabled={!photo || !name || selectedHobbies.length === 0}
          className="w-full py-3 bg-purple-600 hover:bg-purple-400 text-white font-orbitron font-bold rounded-lg transition-all shadow-[0_0_15px_rgba(168,85,247,0.4)] disabled:opacity-50 disabled:cursor-not-allowed uppercase text-sm tracking-widest"
        >
          GENERAR MI DESTINO
        </button>
      </form>
    </div>
  );
};

export default ScannerScreen;
