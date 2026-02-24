
import { GoogleGenAI } from "@google/genai";
import { Car, ChatMessage } from "../types";

// Safe access to environment variables to prevent crashes in non-configured environments
const getApiKey = () => {
  try {
    return (typeof process !== 'undefined' && process.env) ? process.env.API_KEY : '';
  } catch (e) {
    return '';
  }
};

const apiKey = getApiKey();

// Initialize with fallback to prevent instantiation errors from blocking the UI
const ai = new GoogleGenAI({ apiKey: apiKey || 'unavailable' });

export async function getCarRecommendation(userInput: string, inventory: Car[]): Promise<string> {
  if (!apiKey) return "Our AI consultant is currently offline. Please check your configuration.";

  const inventoryContext = inventory.map(car => 
    `${car.year} ${car.make} ${car.model} ($${car.price.toLocaleString()}): ${car.description}`
  ).join('\n');

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `User is looking for a car. Based on their request: "${userInput}", suggest 1-2 cars from our inventory below. Explain why they are a good match.
      
      Current Inventory:
      ${inventoryContext}
      
      Provide a concise, friendly response.`,
      config: {
        systemInstruction: "You are a professional car consultant at DriveSelect AI. You are helpful, knowledgeable, and focus only on recommending cars from the provided inventory.",
        temperature: 0.7,
      }
    });

    return response.text || "I couldn't find a perfect match right now. Could you tell me more about what you're looking for?";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having trouble retrieving recommendations at the moment. Please try again later.";
  }
}

export async function chatStream(history: ChatMessage[], inventory: Car[]) {
  if (!apiKey) throw new Error("API Key not configured");

  const chat = ai.chats.create({
    model: 'gemini-3-flash-preview',
    config: {
      systemInstruction: "You are 'DriveSelect Concierge', a luxury car advisor. Help users find their dream car based on our specific inventory. Be concise and helpful. If asked about prices or specs not in the inventory, be honest but encouraging.",
    }
  });

  const latestMessage = history[history.length - 1];
  return chat.sendMessageStream({ message: latestMessage.parts[0].text });
}
