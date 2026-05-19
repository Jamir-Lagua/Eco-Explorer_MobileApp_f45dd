'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronRight, Globe, Sparkles, BookOpen, MessageSquare, User as UserIcon } from 'lucide-react';
import Link from 'next/link';
import { useHasHydrated } from '@/hooks/useHasHydrated';
import { useState } from 'react';

const steps = [
  {
    title: "Mabuhay, Explorer!",
    description: "I am Tala, your guide to the magical world of Philippine Biodiversity. Are you ready to save our islands?",
    icon: Sparkles,
    color: "text-amber-500",
    bg: "bg-amber-100",
  },
  {
    title: "Learn & Play",
    description: "Dive into our Lessons! You'll explore rainforests, reefs, and more while earning XP to level up.",
    icon: BookOpen,
    color: "text-emerald-500",
    bg: "bg-emerald-100",
    feature: "Lessons Tab"
  },
  {
    title: "Meet Your Tutor",
    description: "Have questions? Ask Teacher Tala! I can help you understand anything about our native species.",
    icon: MessageSquare,
    color: "text-blue-500",
    bg: "bg-blue-100",
    feature: "Tutor Tab"
  },
  {
    title: "Track Your Progress",
    description: "Sign in with Google to save your level and XP. See how much of a Bio-Hero you've become!",
    icon: UserIcon,
    color: "text-purple-500",
    bg: "bg-purple-100",
    feature: "Profile Tab"
  }
];

export default function WelcomePage() {
  const hasHydrated = useHasHydrated();
  const [currentStep, setCurrentStep] = useState(0);

  if (!hasHydrated) return null;

  const step = steps[currentStep];
  const Icon = step.icon;

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-between p-8 overflow-hidden relative">
      {/* Background Accents */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
          }}
          transition={{ duration: 20, repeat: Infinity }}
          className="absolute -top-20 -left-20 w-64 h-64 bg-emerald-50 rounded-full blur-3xl opacity-60"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            rotate: [0, -90, 0],
          }}
          transition={{ duration: 15, repeat: Infinity, delay: 2 }}
          className="absolute -bottom-20 -right-20 w-80 h-80 bg-amber-50 rounded-full blur-3xl opacity-60"
        />
      </div>

      <div className="w-full flex justify-center mt-12 relative">
        {/* The Mascot: Tala the Star */}
        <motion.div
          key={currentStep}
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', damping: 12, stiffness: 100 }}
          className="relative"
        >
          <div className={cn("p-10 rounded-full shadow-2xl transition-colors duration-500", step.bg)}>
            {currentStep === 0 ? (
              <Star size={100} className="text-amber-500 fill-amber-500" strokeWidth={1} />
            ) : (
              <Icon size={100} className={step.color} strokeWidth={1.5} />
            )}
          </div>

          {/* Sparkles around mascot */}
          <motion.div
            animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute -top-4 -right-4 text-amber-400"
          >
            <Sparkles size={32} />
          </motion.div>

          {/* Speech Bubble */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="absolute -right-32 top-0 bg-slate-900 text-white px-4 py-2 rounded-2xl rounded-bl-none text-xs font-black uppercase tracking-wider shadow-lg whitespace-nowrap"
          >
            {currentStep === 0 ? "Mabuhay!" : step.feature}
          </motion.div>
        </motion.div>
      </div>

      <div className="w-full space-y-8 z-10 text-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-3"
          >
            {currentStep === 0 && (
              <div className="flex items-center justify-center gap-2 text-primary font-black uppercase tracking-[0.3em] text-sm">
                <Globe size={16} />
                The Philippines
              </div>
            )}
            <h1 className="text-4xl font-black text-slate-900 tracking-tighter uppercase">
              {step.title}
            </h1>
            <p className="text-slate-500 font-medium text-lg px-4 leading-relaxed">
              {step.description}
            </p>
          </motion.div>
        </AnimatePresence>

        <motion.div className="px-4 space-y-4">
          {currentStep < steps.length - 1 ? (
            <button
              onClick={() => setCurrentStep(currentStep + 1)}
              className="w-full bg-primary text-white py-6 rounded-3xl font-black uppercase text-xl shadow-2xl shadow-emerald-200 flex items-center justify-center gap-3 active:scale-95 transition-transform group"
            >
              Next
              <ChevronRight className="group-hover:translate-x-1 transition-transform" />
            </button>
          ) : (
            <Link href="/">
              <button className="w-full bg-slate-900 text-white py-6 rounded-3xl font-black uppercase text-xl shadow-2xl shadow-slate-200 flex items-center justify-center gap-3 active:scale-95 transition-transform group">
                Start Exploring!
                <ChevronRight className="group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
          )}

          {/* Step Indicators */}
          <div className="flex justify-center gap-2 pt-4">
            {steps.map((_, i) => (
              <div
                key={i}
                className={cn(
                  "h-2 rounded-full transition-all duration-300",
                  i === currentStep ? "w-8 bg-primary" : "w-2 bg-slate-200"
                )}
              />
            ))}
          </div>
        </motion.div>
      </div>

      <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest mb-4">
        Version 1.0 • Eco Explorer
      </p>
    </div>
  );
}

function cn(...classes: any[]) {
  return classes.filter(Boolean).join(' ');
}
