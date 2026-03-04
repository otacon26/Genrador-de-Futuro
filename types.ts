
export enum Degree {
  DAM = 'Desarrollo de aplicaciones multiplataforma',
  DEVOPS = 'Despliegue de Productos Software en Contenedores',
  SISTEMAS = 'Sistemas Microinformáticos y Redes',
  CIBER = 'Ciberseguridad'
}

export enum Hobby {
  Games = 'Videojuegos',
  Hardware = 'Hardware & Robótica',
  AI = 'Inteligencia Artificial',
  Design = 'Diseño & UI',
  Hacking = 'Hacking Ético',
  Cloud = 'Cloud Computing',
  Blockchain = 'Blockchain & Web3',
  Data = 'Big Data & Analytics',
  IoT = 'Internet of Things',
  DevOps = 'Automatización & CI/CD'
}

export interface UserProfile {
  name: string;
  degree: Degree;
  hobbies: Hobby[];
  photo: string | null;
}

export interface PredictionResult {
  futureTitle: string;
  mission: string;
  bio: string;
}

export type AppState = 'WELCOME' | 'SCANNING' | 'RESULT';
