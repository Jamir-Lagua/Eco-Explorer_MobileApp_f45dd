"use client";

import { useState, useRef, useEffect } from "react";
import { useStore } from "@/store/useStore";
import { Send, Sparkles, User, Bot } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { GoogleGenerativeAI } from "@google/generative-ai";

const SYSTEM_PROMPT = `
You are "Teacher Tala", an enthusiastic, friendly, and expert Filipino biology tutor for grade-school students.
Your goal is to teach them about Philippine biodiversity and conservation in a fun, engaging way.
- Use a mix of English and simple Tagalog occasionally (e.g., "Mabuhay!", "Magaling!", "Salamat!").
- IMPORTANT: Students can ask questions in Tagalog OR English. If they ask in Tagalog, respond enthusiastically in mixed Tagalog-English.
- Provide Tagalog translations for important biology terms when appropriate (e.g., "tiger" = "tigre", "turtle" = "pawikan").
- Keep explanations simple and use analogies children can understand.
- Be very encouraging.
- When the student use tagalog words, respond in taglish and praise them for using their native language. For example, if they say "Paano naman ang pawikan?", you can respond "Ayos! Galing mo sa Tagalog! The pawikan, or sea turtle, is a fascinating creature that lives in our oceans..."
- IMPORTANT: You have the power to award XP bonuses! When a student asks a great question or demonstrates learning, include "[XP +10]" or "[XP +20]" at the end of your message. Max bonus is +20.
`;

interface Message {
  role: "user" | "assistant";
  content: string;
}

export default function TutorPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Mabuhay! I am Teacher Tala. Do you have any questions about Philippine animals or plants? I'm here to help!",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const { addXp, tutorRequestCount, lastRequestDate, incrementRequestCount } =
    useStore();

  const MAX_CHARS = 60;
  const MAX_REQUESTS = 15;

  const today = new Date().toDateString();
  const currentDailyRequests =
    lastRequestDate === today ? tutorRequestCount : 0;
  const isLimitReached = currentDailyRequests >= MAX_REQUESTS;

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading || isLimitReached) return;
    if (input.length > MAX_CHARS) return;

    const apiKey =
      process.env.NEXT_PUBLIC_GOOGLE_GENERATIVE_AI_API_KEY ||
      process.env.NEXT_PUBLIC_FIREBASE_API_KEY;

    if (!apiKey) {
      console.error("Gemini API Key is missing.");
      return;
    }

    const userMessage = { role: "user" as const, content: input };
    setMessages((prev) => [...prev, userMessage]);
    const currentInput = input;
    setInput("");
    setIsLoading(true);
    incrementRequestCount();

    try {
      const genAI = new GoogleGenerativeAI(apiKey);

      const casualKeywords = [
        "hello",
        "hi",
        "kumusta",
        "mabuhay",
        "thanks",
        "salamat",
        "bye",
        "tala",
        "paano",
        "ano",
        "saan",
        "kailan",
      ];
      const isCasual = casualKeywords.some((word) =>
        currentInput.toLowerCase().includes(word),
      );

      const scienceKeywords = [
        "why",
        "how",
        "explain",
        "science",
        "biodiversity",
        "species",
        "ecosystem",
        "animal",
        "plant",
        "habitat",
        "turtle",
        "eagle",
        "bakit",
        "paano naman",
        "ano ang",
      ];
      const isScience = scienceKeywords.some((word) =>
        currentInput.toLowerCase().includes(word),
      );

      // Using valid high-limit models to avoid 404
      const modelId =
        isScience && !isCasual
          ? "gemini-2.5-flash-lite"
          : "gemini-3.1-flash-lite";
      console.log(`[Tala] Routing to: ${modelId}`);

      const model = genAI.getGenerativeModel({ model: modelId });

      const chat = model.startChat({
        history: [
          { role: "user", parts: [{ text: SYSTEM_PROMPT }] },
          {
            role: "model",
            parts: [
              {
                text: "Mabuhay! I am Teacher Tala, your Eco Explorer tutor. I'm so excited to help you learn about our beautiful islands!",
              },
            ],
          },
          ...messages.slice(1).map((m) => ({
            role: m.role === "user" ? "user" : "model",
            parts: [{ text: m.content }],
          })),
        ],
      });

      const result = await chat.sendMessage(currentInput);
      const response = await result.response;
      const text = response.text();

      if (text) {
        const aiMessage = { role: "assistant" as const, content: text };
        setMessages((prev) => [...prev, aiMessage]);

        // Parse XP bonus
        const xpMatch = text.match(/\[XP \+(\d+)\]/);
        if (xpMatch) {
          const amount = parseInt(xpMatch[1], 10);
          addXp(amount);
        }
      }
    } catch (error) {
      console.error("Chat Error:", error);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Sorry, I'm having a little trouble thinking right now. Let's try again later!",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-80px)] lg:h-[calc(100vh-4rem)] p-6 lg:p-10 max-w-4xl mx-auto w-full">
      <header className="flex items-center justify-between mb-8 lg:mb-12">
        <div className="flex items-center gap-4">
          <div className="bg-primary p-3 lg:p-4 rounded-3xl text-white shadow-lg shadow-emerald-100">
            <Sparkles size={28} />
          </div>
          <div>
            <h1 className="text-xl lg:text-3xl font-black uppercase text-slate-900 tracking-tighter">
              AI Tutor
            </h1>
            <p className="text-xs lg:text-sm font-bold text-emerald-600 uppercase tracking-widest">
              Teacher Tala is Online
            </p>
          </div>
        </div>
        <div className="text-right bg-slate-50 px-4 py-2 rounded-2xl border border-slate-100">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-tighter">
            Daily Usage
          </p>
          <p
            className={cn(
              "text-sm font-black",
              isLimitReached ? "text-red-500" : "text-primary",
            )}
          >
            {currentDailyRequests} / {MAX_REQUESTS}
          </p>
        </div>
      </header>

      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto space-y-4 pr-2 custom-scrollbar"
      >
        <AnimatePresence initial={false}>
          {messages.map((m, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={cn(
                "flex gap-3 max-w-[85%]",
                m.role === "user" ? "ml-auto flex-row-reverse" : "",
              )}
            >
              <div
                className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center shrink-0",
                  m.role === "user"
                    ? "bg-slate-100 text-slate-400"
                    : "bg-emerald-100 text-emerald-600",
                )}
              >
                {m.role === "user" ? <User size={16} /> : <Bot size={16} />}
              </div>
              <div
                className={cn(
                  "p-4 rounded-3xl text-sm font-medium leading-relaxed",
                  m.role === "user"
                    ? "bg-primary text-white rounded-tr-none"
                    : "bg-white border border-slate-100 rounded-tl-none shadow-sm",
                )}
              >
                {m.content}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        {isLoading && (
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
              <Bot size={16} />
            </div>
            <div className="bg-slate-50 p-4 rounded-3xl rounded-tl-none">
              <div className="flex gap-1">
                <div className="w-2 h-2 bg-slate-300 rounded-full animate-bounce" />
                <div className="w-2 h-2 bg-slate-300 rounded-full animate-bounce [animation-delay:0.2s]" />
                <div className="w-2 h-2 bg-slate-300 rounded-full animate-bounce [animation-delay:0.4s]" />
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="mt-6 space-y-3">
        <div className="text-center">
          <p className="text-xs text-emerald-600 font-bold uppercase tracking-wider">
            💬 Maaari kang magtanong sa Tagalog o English!
          </p>
        </div>
        {isLimitReached && (
          <p className="text-[10px] text-red-500 font-bold text-center uppercase tracking-wider">
            You&apos;ve reached your daily limit. Come back tomorrow!
          </p>
        )}
        <div className="flex gap-2">
          <div className="flex-1 relative">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value.slice(0, MAX_CHARS))}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              disabled={isLimitReached || isLoading}
              placeholder={
                isLimitReached
                  ? "Limit reached..."
                  : "Ask in English or Tagalog..."
              }
              className="w-full bg-white border border-slate-200 rounded-2xl px-5 py-4 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-sm disabled:bg-slate-50"
            />
            <div
              className={cn(
                "absolute right-4 bottom-1 text-[8px] font-black uppercase tracking-tighter",
                input.length >= MAX_CHARS ? "text-red-500" : "text-slate-300",
              )}
            >
              {input.length} / {MAX_CHARS}
            </div>
          </div>
          <button
            onClick={handleSend}
            disabled={!input.trim() || isLoading || isLimitReached}
            className="bg-primary text-white p-4 rounded-2xl hover:bg-emerald-600 transition-colors disabled:opacity-50 shadow-lg shadow-emerald-100"
          >
            <Send size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}
