
import { GoogleGenAI } from "@google/genai";
import dotenv from 'dotenv';

dotenv.config();

export const getGeminiResponse = async (prompt) => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY is not configured in backend environment");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: "Du er en juridisk ekspert hos Cohero, et dansk firma der hjælper socialrådgiverstuderende med klager. Svar professionelt, præcist og på dansk. Overhold altid GDPR og fokusér på faglig sparring."
      }
    });

    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};
