import { GoogleGenAI, Chat } from "@google/genai";

let aiClient: GoogleGenAI | null = null;

const getClient = (): GoogleGenAI => {
  if (!aiClient) {
    // Ideally, check if API_KEY exists, but for this demo we assume it might be injected or handled
    // If process.env.API_KEY is missing, the SDK will throw. 
    // We wrap in try-catch in the calling function to handle UI errors gracefully.
    aiClient = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }
  return aiClient;
};

export const createNutritionChat = (): Chat => {
  const ai = getClient();
  return ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: `You are "Chef Bot", a friendly and knowledgeable AI assistant for a college mess (cafeteria). 
      Your goal is to answer student questions about nutrition, ingredients, healthy eating habits, and the mess menu.
      Keep answers concise, encouraging, and helpful. Use emojis occasionally.
      
      The current menu context is:
      Breakfast: Idli, Dosa, Pongal, Tea.
      Lunch: Rice, Sambar, Poriyal, Curd.
      Dinner: Chapati, Kurma, Veg Rice.
      `,
    },
  });
};
