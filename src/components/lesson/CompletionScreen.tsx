"use client";

import { LessonContent } from "@/lib/lessonData";
import { motion } from "framer-motion";
import { Trophy, Star, ChevronRight } from "lucide-react";
import confetti from "canvas-confetti";
import { useEffect, useRef } from "react";
import { useStore } from "@/store/useStore";

export default function CompletionScreen({
  lesson,
  onFinish,
}: {
  lesson: LessonContent;
  onFinish: () => void;
}) {
  const { isMuted } = useStore();
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Play confetti
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#10b981", "#f59e0b", "#3b82f6"],
    });

    // Play victory sound
    if (!isMuted && audioRef.current) {
      audioRef.current
        .play()
        .catch((e) => console.log("Audio play blocked", e));
    }
  }, [isMuted]);

  return (
    <div className="h-full flex flex-col items-center justify-center p-8 text-center space-y-8">
      <audio
        ref={audioRef}
        src="https://assets.mixkit.co/sfx/preview/mixkit-winning-chimes-2015.mp3"
      />
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1, rotate: [0, 10, -10, 0] }}
        transition={{
          scale: { type: "spring", duration: 1 },
          rotate: { duration: 1, ease: "easeInOut" },
        }}
        className="relative"
      >
        <div className="bg-amber-100 p-10 rounded-full text-amber-500 shadow-xl shadow-amber-100">
          <Trophy size={80} strokeWidth={2.5} />
        </div>
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute -top-2 -right-2 bg-white p-2 rounded-full shadow-md text-amber-500"
        >
          <Star size={24} fill="currentColor" />
        </motion.div>
      </motion.div>

      <div className="space-y-2">
        <h2 className="text-4xl font-black uppercase text-slate-900 leading-tight">
          Excellent Work!
        </h2>
        <p className="text-slate-500 font-medium text-lg">
          You&apos;ve mastered the{" "}
          <span className="text-emerald-600 font-bold">{lesson.title}</span>.
        </p>
      </div>

      <div className="bg-emerald-50 px-8 py-4 rounded-3xl border-2 border-emerald-100">
        <p className="text-emerald-700 font-black text-2xl uppercase tracking-tighter">
          +{lesson.xpReward} XP
        </p>
      </div>

      <button
        onClick={onFinish}
        className="w-full py-3 px-5 lg:py-4 lg:px-6 rounded-xl lg:rounded-2xl bg-slate-900 text-white font-bold lg:font-black uppercase text-sm lg:text-base flex items-center justify-center gap-2 shadow-lg lg:shadow-xl shadow-slate-200 active:scale-95 transition-transform hover:bg-slate-800"
      >
        Finish Lesson
        <ChevronRight size={18} className="lg:w-5 lg:h-5" />
      </button>
    </div>
  );
}
