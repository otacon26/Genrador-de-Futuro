
import React, { useState, useCallback, useRef, useEffect } from 'react';
import WelcomeScreen from './components/WelcomeScreen';
import ScannerScreen from './components/ScannerScreen';
import ResultCard from './components/ResultCard';
import { AppState, UserProfile, PredictionResult, Degree, Hobby } from './types';
import { generateEpicBio } from './services/geminiService';

const App: React.FC = () => {
  const [step, setStep] = useState<AppState>('WELCOME');
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [prediction, setPrediction] = useState<PredictionResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Handle shared results from URL
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('share') === 'true') {
      const name = params.get('name') || 'Agente Desconocido';
      const title = params.get('title') || 'Consultor Senior';
      const mission = params.get('mission') || 'Misión Clasificada';
      const bio = params.get('bio') || 'Biografía encriptada.';
      const degree = params.get('degree') as Degree || Degree.DAM;

      setProfile({
        name,
        degree,
        hobbies: [],
        photo: `https://picsum.photos/seed/${name}/400/400?grayscale`
      });
      setPrediction({
        futureTitle: title,
        mission,
        bio
      });
      setStep('RESULT');
    }
  }, []);

  const startScanning = () => setStep('SCANNING');

  const generatePrediction = useCallback(async (data: UserProfile) => {
    setIsLoading(true);
    setProfile(data);

    // Dynamic Title Logic based on inputs
    let futureTitle = "Consultor Tecnológico Senior";
    let mission = "Misión: Optimización de flujos de datos globales.";

    const mainHobby = data.hobbies[0] || Hobby.AI;

    if (data.degree === Degree.DAM) {
      if (mainHobby === Hobby.Games) futureTitle = "Lead Gameplay Engineer @ Nintendo Global";
      else if (mainHobby === Hobby.Design) futureTitle = "Chief Immersive Architect @ Meta-Verse (2029)";
      else if (mainHobby === Hobby.AI) futureTitle = "Senior Neural-Interface Developer @ Neuralink";
      else futureTitle = "Senior Cross-Platform Strategist @ Google Quantum";
    } else if (data.degree === Degree.DEVOPS) {
      if (mainHobby === Hobby.Cloud) futureTitle = "Principal Cloud Architect @ AWS Global";
      else if (mainHobby === Hobby.DevOps) futureTitle = "Director de Infraestructura Inmutable - SpaceX";
      else if (mainHobby === Hobby.Data) futureTitle = "Data Pipeline Commander @ CERN";
      else futureTitle = "Orquestador de Microservicios Galácticos - Starlink";
    } else if (data.degree === Degree.SISTEMAS) {
      if (mainHobby === Hobby.Hardware) futureTitle = "Ingeniero de Sistemas de Soporte Vital - Estación Lunar";
      else if (mainHobby === Hobby.IoT) futureTitle = "Arquitecto de Ciudades Inteligentes - Neo-Tokyo";
      else if (mainHobby === Hobby.Cloud) futureTitle = "Administrador de Nodos Cuánticos - IBM Research";
      else futureTitle = "Especialista en Redes de Comunicación Interplanetaria - NASA";
    } else if (data.degree === Degree.CIBER) {
      if (mainHobby === Hobby.Hacking) futureTitle = "Comandante de Ciber-Defensa - Escuadrón 101";
      else if (mainHobby === Hobby.AI) futureTitle = "Guardian de Algoritmos Conscientes - DeepMind";
      else if (mainHobby === Hobby.Blockchain) futureTitle = "Auditor de Contratos Inteligentes - Banco Central Digital";
      else futureTitle = "Analista de Amenazas Cuánticas - Interpol Digital";
    }

    mission = `Misión: Liderar la transformación ${data.degree === Degree.CIBER ? 'de seguridad' : 'tecnológica'} más importante del siglo XXI.`;

    // Generate AI Bio
    const bio = await generateEpicBio(data.name, data.degree, mainHobby);

    setPrediction({ futureTitle, mission, bio });
    setStep('RESULT');
    setIsLoading(false);
  }, []);

  const reset = () => {
    setStep('WELCOME');
    setProfile(null);
    setPrediction(null);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 relative overflow-hidden bg-black">
      {/* Matrix-like background effect */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-green-900 via-transparent to-transparent"></div>
      </div>

      <main className="w-full max-w-lg z-20">
        {step === 'WELCOME' && <WelcomeScreen onStart={startScanning} />}
        {step === 'SCANNING' && (
          <ScannerScreen 
            onComplete={generatePrediction} 
            isLoading={isLoading} 
          />
        )}
        {step === 'RESULT' && profile && prediction && (
          <ResultCard 
            profile={profile} 
            prediction={prediction} 
            onReset={reset} 
          />
        )}
      </main>

      {/* Footer / Instructions */}
      <footer className="mt-8 text-[10px] text-gray-500 text-center max-w-xs uppercase tracking-widest opacity-50">
        SISTEMA DE GENERACIÓN DE FUTURO V.3.1.0 // FP INFORMÁTICA // 2024
      </footer>
    </div>
  );
};

export default App;
