"use client";

import { useState, use, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { lessons } from "@/lib/lessonData";
import { useStore } from "@/store/useStore";
import { X, ChevronLeft, ChevronRight, Lock } from "lucide-react";

// Sub-components
import IntroScreen from "@/components/lesson/IntroScreen";
import VideoScreen from "@/components/lesson/VideoScreen";
import TimelineScreen from "@/components/lesson/TimelineScreen";
import SpeciesScreen from "@/components/lesson/SpeciesScreen";
import HabitatGame from "@/components/lesson/HabitatGame";
import QuizScreen from "@/components/lesson/QuizScreen";
import CompletionScreen from "@/components/lesson/CompletionScreen";

export default function LessonClient({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const lesson = lessons.find((l) => l.id === id);
  const { completeLesson, addXp, incrementStreak } = useStore();

  const [currentStep, setCurrentStep] = useState(0);
  const [canContinue, setCanContinue] = useState(true);

  if (!lesson) return <div className="p-10 text-center">Lesson not found.</div>;

  const totalSteps = 7;
  const progress = (currentStep / (totalSteps - 1)) * 100;

  const nextStep = () => {
    setCurrentStep((s) => Math.min(s + 1, totalSteps - 1));
    // Reset canContinue for the next step unless it's the last few steps
    setCanContinue(true);
  };

  const prevStep = () => setCurrentStep((s) => Math.max(s - 1, 0));

  // Effect to handle special gating for certain steps
  useEffect(() => {
    if (currentStep === 1) {
      // Video Step
      setCanContinue(false);
    } else {
      setCanContinue(true);
    }
  }, [currentStep]);

  const handleComplete = () => {
    completeLesson(lesson.id);
    addXp(lesson.xpReward);
    incrementStreak();
    router.push("/lessons");
  };

  const steps = [
    <IntroScreen key="intro" lesson={lesson} />,
    <VideoScreen
      key="video"
      lesson={lesson}
      onComplete={() => setCanContinue(true)}
    />,
    <TimelineScreen key="timeline" lesson={lesson} />,
    <SpeciesScreen key="species" lesson={lesson} />,
    <HabitatGame key="habitat" lesson={lesson} />,
    <QuizScreen key="quiz" lesson={lesson} />,
    <CompletionScreen
      key="completion"
      lesson={lesson}
      onFinish={handleComplete}
    />,
  ];

  return (
    <div className="flex flex-col h-screen bg-white max-w-5xl mx-auto w-full border-x border-slate-50">
      {/* Lesson Header */}
      <header className="p-6 flex items-center gap-6 border-b border-slate-50 sticky top-0 bg-white z-10">
        <button
          onClick={() => router.back()}
          className="text-slate-400 hover:text-slate-600 transition-colors"
        >
          <X size={28} />
        </button>
        <div className="flex-1">
          <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden shadow-inner">
            <motion.div
              className="bg-primary h-full"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>
        <span className="text-xs font-black text-slate-400 uppercase tracking-tighter">
          {currentStep + 1} / {totalSteps}
        </span>
      </header>

      {/* Step Content */}
      <main className="flex-1 relative overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="h-full w-full"
          >
            {steps[currentStep]}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Navigation Footer */}
      {currentStep < totalSteps - 1 && (
        <footer className="px-4 py-3 lg:px-6 lg:py-4 flex gap-3 border-t border-slate-50 bg-white">
          {currentStep > 0 && (
            <button
              onClick={prevStep}
              className="flex-1 py-2.5 px-4 lg:py-3 lg:px-5 rounded-xl lg:rounded-2xl border-2 border-slate-100 text-slate-500 font-bold lg:font-black uppercase text-sm lg:text-base flex items-center justify-center gap-1 lg:gap-2 hover:border-slate-200 transition-colors"
            >
              <ChevronLeft size={18} className="lg:hidden" />
              <ChevronLeft size={20} className="hidden lg:block" />
              <span className="hidden sm:inline">Back</span>
            </button>
          )}
          <button
            onClick={nextStep}
            disabled={!canContinue}
            className={`flex-[2] py-2.5 px-4 lg:py-3 lg:px-5 rounded-xl lg:rounded-2xl font-bold lg:font-black uppercase text-sm lg:text-base flex items-center justify-center gap-1 lg:gap-2 transition-all ${
              canContinue
                ? "bg-primary text-white shadow-md lg:shadow-lg shadow-emerald-100 active:scale-95 hover:shadow-lg"
                : "bg-slate-100 text-slate-400 cursor-not-allowed"
            }`}
          >
            {currentStep === 0 ? "Start" : "Continue"}
            {canContinue ? (
              <ChevronRight size={18} className="lg:hidden" />
            ) : (
              <Lock size={16} className="lg:hidden" />
            )}
            {canContinue ? (
              <ChevronRight size={20} className="hidden lg:block" />
            ) : (
              <Lock size={18} className="hidden lg:block" />
            )}
          </button>
        </footer>
      )}
    </div>
  );
}
