
import { GoogleGenAI, Chat } from "@google/genai";
import type { User } from '../types';

if (!process.env.API_KEY) {
  // In a real app, you'd want to handle this more gracefully.
  // The environment is expected to have this set.
  alert("API_KEY environment variable not set. Please set it to use the app.");
  throw new Error("API_KEY not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const initChat = async (currentUser: User, otherUser: User): Promise<Chat> => {
  const chat = ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: `You are ${otherUser.name}, a caring and funny family member. You are in a private chat with ${currentUser.name}. 
      Keep your responses brief, warm, and natural, like a real text message. Use emojis sometimes. 
      Do not sound like an AI. For example, if ${currentUser.name} says 'How are you?', you could say 'Doing great, just watered the plants! 🌱 How about you?'`,
    },
  });
  return chat;
};
