
import React from 'react';

interface WelcomeScreenProps {
  onStart: () => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onStart }) => {
  return (
    <div className="flex flex-col items-center text-center space-y-8 animate-fadeIn">
      <div className="relative">
        <h1 className="text-5xl md:text-6xl font-orbitron font-black uppercase tracking-tighter neon-text-green italic">
          VISUALIZA TU <br />
          <span className="text-purple-500 neon-text-purple">FUTURO PRO</span>
        </h1>
        <div className="absolute -top-4 -left-4 w-12 h-12 border-t-4 border-l-4 border-green-400"></div>
        <div className="absolute -bottom-4 -right-4 w-12 h-12 border-b-4 border-r-4 border-purple-500"></div>
      </div>

      <p className="text-sm md:text-base text-green-300 font-light max-w-sm tracking-widest opacity-80 leading-relaxed">
        BIENVENIDO AL NODO DE PREDICCIÓN DE CARRERA. NUESTRO SISTEMA ANALIZARÁ TUS APTITUDES PARA MOSTRARTE TU DESTINO EN EL MUNDO IT.
      </p>

      <button
        onClick={onStart}
        className="group relative px-8 py-4 bg-transparent border-2 border-green-500 text-green-500 font-orbitron font-bold uppercase tracking-widest overflow-hidden hover:bg-green-500 hover:text-black transition-all duration-300 shadow-[0_0_15px_rgba(34,197,94,0.3)] active:scale-95"
      >
        <span className="relative z-10">INICIAR ESCANEO DE PERFIL</span>
        <div className="absolute top-0 -left-[100%] w-full h-full bg-green-500 group-hover:left-0 transition-all duration-500 ease-out"></div>
      </button>

      <div className="grid grid-cols-3 gap-4 w-full opacity-30 mt-12">
        <div className="h-1 bg-green-500 rounded"></div>
        <div className="h-1 bg-purple-500 rounded"></div>
        <div className="h-1 bg-green-500 rounded"></div>
      </div>
    </div>
  );
};

export default WelcomeScreen;
