
import { GoogleGenAI, Type } from "@google/genai";
import { Degree, Hobby } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function generateEpicBio(name: string, degree: Degree, hobby: Hobby): Promise<string> {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Eres una IA avanzada del año 2045. Crea una biografía profesional épica, corta y motivadora para un carnet holográfico.
      Datos del usuario:
      Nombre: ${name}
      Especialidad: ${degree}
      Pasión: ${hobby}
      
      La biografía debe sonar futurista, mencionando logros increíbles en un tono cyberpunk. Máximo 150 caracteres.`,
      config: {
        temperature: 0.8,
        topP: 0.95,
      }
    });

    return response.text || "Su contribución a la red global ha redefinido los límites de la realidad digital.";
  } catch (error) {
    console.error("Error generating bio:", error);
    return "Arquitecto de sistemas cuánticos liderando la próxima revolución tecnológica desde el Nexo Central.";
  }
}
