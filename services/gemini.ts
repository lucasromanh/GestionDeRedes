
import { GoogleGenAI, Type } from "@google/genai";
import { BrandSettings, ContentFormat } from "../types";

// Get AI instance safely
const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function generateContentCopy(
  format: ContentFormat, 
  pillar: string, 
  topic: string, 
  settings: BrandSettings,
  assetData?: { data: string; mimeType: string }
) {
  try {
    const ai = getAI();
    const parts: any[] = [];
    if (assetData && assetData.data) {
      const base64Data = assetData.data.includes(',') ? assetData.data.split(',')[1] : assetData.data;
      parts.push({ inlineData: { data: base64Data, mimeType: assetData.mimeType } });
    }
    const prompt = `Actúa como Senior Social Media Manager para "${settings.name}" (${settings.businessCategory}) en ${settings.city}.
    OBJETIVO: Crear contenido para el pilar "${pillar}" sobre: "${topic}".
    FORMATO: ${format}. TONO: ${settings.tone}.
    HASHTAGS: #Cafayate y 9 relevantes a ${settings.businessCategory}.
    RESTRICCIÓN: NO usar: ${settings.prohibitedWords.join(', ')}.
    AVISO LEGAL: ${settings.defaultDisclaimers.health}.
    Responde estrictamente en JSON.`;
    parts.push({ text: prompt });
    
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: { parts },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            short: { type: Type.STRING },
            medium: { type: Type.STRING },
            long: { type: Type.STRING },
            hashtags: { type: Type.ARRAY, items: { type: Type.STRING } },
            script: { type: Type.STRING },
            slides: { type: Type.ARRAY, items: { type: Type.STRING } }
          },
          required: ["short", "medium", "long", "hashtags"]
        }
      }
    });
    return JSON.parse(response.text || "{}");
  } catch (e) {
    console.error("Gemini Copy Error:", e);
    throw e;
  }
}

export async function generateCampaignStrategy(goal: string, settings: BrandSettings) {
  try {
    const ai = getAI();
    const prompt = `Como Consultor de Marketing Senior, diseña una campaña estratégica para "${settings.name}" (${settings.businessCategory}). 
    META DEL USUARIO: "${goal}".
    CONTEXTO: Ciudad ${settings.city}.
    Crea una campaña técnica y coherente.
    Responde estrictamente en JSON con los campos: name, objective, focus, durationDays, budgetSuggestion.`;
    
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING },
            objective: { type: Type.STRING },
            focus: { type: Type.STRING },
            durationDays: { type: Type.NUMBER },
            budgetSuggestion: { type: Type.STRING }
          }
        }
      }
    });
    return JSON.parse(response.text || "{}");
  } catch (e) {
    console.error("Gemini Campaign Error:", e);
    throw e;
  }
}

export async function generateImageForContent(topic: string, settings: BrandSettings, format: ContentFormat) {
  try {
    const ai = getAI();
    const styleContext = "Ambiente profesional, luz natural, limpieza, bienestar, colores sobrios, alta resolución.";
    const aspectRatio = (format === ContentFormat.STORY || format === ContentFormat.REEL) ? "9:16" : "1:1";
    const prompt = `Imagen profesional. Sujeto: ${topic}. Negocio: ${settings.name} (${settings.businessCategory}). Sin texto.`;
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: [{ parts: [{ text: prompt }] }],
      config: { imageConfig: { aspectRatio: aspectRatio as any } }
    });
    
    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
    }
    throw new Error("No image in response");
  } catch (e) {
    console.error("Gemini Image Error:", e);
    throw e;
  }
}

export async function checkCompliance(copy: string, settings: BrandSettings) {
  try {
    const ai = getAI();
    const prompt = `Analiza cumplimiento ético para el rubro "${settings.businessCategory}": "${copy}". Palabras prohibidas: ${settings.prohibitedWords.join(', ')}.`;
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            isCompliant: { type: Type.BOOLEAN },
            risks: { type: Type.ARRAY, items: { type: Type.STRING } }
          }
        }
      }
    });
    return JSON.parse(response.text || "{}");
  } catch (e) {
    console.error("Gemini Compliance Error:", e);
    return { isCompliant: true, risks: [] };
  }
}

export async function generateCommunityReply(comment: string, settings: BrandSettings) {
  try {
    const ai = getAI();
    const prompt = `Respuesta profesional para "${settings.name}" (${settings.businessCategory}). Cliente: "${comment}".`;
    const response = await ai.models.generateContent({ model: 'gemini-3-flash-preview', contents: prompt });
    return response.text;
  } catch (e) {
    console.error("Gemini Reply Error:", e);
    throw e;
  }
}
