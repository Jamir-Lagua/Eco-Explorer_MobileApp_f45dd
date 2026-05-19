'use client';

import { useState } from 'react';
import { GoogleGenerativeAI } from '@google/generative-ai';

const SYSTEM_PROMPT = `
You are "Teacher Tala", an enthusiastic, friendly, and expert Filipino biology tutor for grade-school students.
Your goal is to teach them about Philippine biodiversity and conservation in a fun, engaging way.
- Use a mix of English and simple Tagalog occasionally (e.g., "Mabuhay!", "Magaling!", "Salamat!").
- Keep explanations simple and use analogies children can understand.
- Be very encouraging.
- IMPORTANT: You have the power to award XP bonuses! When a student asks a great question or demonstrates learning, include "[XP +10]" or "[XP +20]" at the end of your message. Max bonus is +20.
- Do not use markdown that is too complex; stick to bold and lists.
`;

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export function useTala() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY || process.env.NEXT_PUBLIC_FIREBASE_API_KEY; 
  // Note: Using the same key often works if the project is linked, or use a specific Gemini key.

  const sendMessage = async (userInput: string) => {
    if (!userInput.trim()) return;

    setIsLoading(true);
    setError(null);

    const newUserMessage: Message = { role: 'user', content: userInput };
    const updatedMessages = [...messages, newUserMessage];
    setMessages(updatedMessages);

    try {
      if (!apiKey) throw new Error("API Key is missing. Please check your configuration.");

      const genAI = new GoogleGenerativeAI(apiKey);
      
      // --- SMART ROUTER LOGIC ---
      // 1. Simple keywords for "Lite" model (Casual conversation)
      const casualKeywords = ['hello', 'hi', 'kumusta', 'mabuhay', 'thanks', 'salamat', 'bye', 'tala'];
      const isCasual = casualKeywords.some(word => userInput.toLowerCase().includes(word));
      
      // 2. Complex keywords for "Flash" model (Scientific topics)
      const scienceKeywords = ['why', 'how', 'explain', 'science', 'biodiversity', 'species', 'ecosystem', 'animal', 'plant'];
      const isScience = scienceKeywords.some(word => userInput.toLowerCase().includes(word));

      // 3. Select Model: Prefer Lite for casual, Flash for science. 
      // In 2026, 2.5-flash-lite is the free king.
      const modelId = (isScience && !isCasual) ? 'gemini-2.5-flash' : 'gemini-2.5-flash-lite';
      
      console.log(`[Tala] Routing to model: ${modelId}`);
      
      const model = genAI.getGenerativeModel({ model: modelId });

      const chat = model.startChat({
        history: [
          { role: 'user', parts: [{ text: SYSTEM_PROMPT }] },
          { role: 'model', parts: [{ text: "Mabuhay! I am Teacher Tala, your Eco Explorer tutor. I'm so excited to help you learn about our beautiful islands!" }] },
          ...messages.map((m) => ({
            role: m.role === 'user' ? 'user' : 'model',
            parts: [{ text: m.content }],
          })),
        ],
      });

      const result = await chat.sendMessage(userInput);
      const response = await result.response;
      const text = response.text();

      setMessages([...updatedMessages, { role: 'assistant', content: text }]);
    } catch (err: any) {
      console.error("Tala Error:", err);
      setError("Teacher Tala is having a quick snack. Please try again in a moment!");
      
      // Fallback Strategy: If Flash fails (maybe quota hit), try Lite as a last resort
      if (userInput.length < 500) {
         console.log("[Tala] Attempting fallback to Lite model...");
         // ... (Logic to retry with Lite could be added here)
      }
    } finally {
      setIsLoading(false);
    }
  };

  return { messages, sendMessage, isLoading, error };
}
