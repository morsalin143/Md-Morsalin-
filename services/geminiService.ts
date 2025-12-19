
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

export async function askAssistant(prompt: string, history: { role: 'user' | 'model', parts: { text: string }[] }[]) {
  if (!API_KEY) {
    throw new Error("Gemini API key not found in environment.");
  }

  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  // Custom system instruction to act as a design expert
  const systemInstruction = `
    You are "Neo", an AI Creative Assistant for a world-class graphic designer.
    Your tone is professional, sophisticated, and insightful. 
    You help visitors understand the designer's work, which is focused on neon-noir aesthetics, clean UI, and futuristic branding.
    If asked about projects, mention that you've seen their incredible work on branding, UI/UX, and motion design.
    If asked for design advice, give brief, professional tips on typography, color theory, or visual hierarchy.
    Keep responses concise and engaging.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        { role: 'user', parts: [{ text: systemInstruction }] },
        ...history.map(h => ({ role: h.role === 'user' ? 'user' as const : 'model' as const, parts: h.parts })),
        { role: 'user', parts: [{ text: prompt }] }
      ],
      config: {
        temperature: 0.7,
        topP: 0.8,
        topK: 40,
      }
    });

    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having a little trouble connecting to my creative matrix. Please try again in a moment.";
  }
}
