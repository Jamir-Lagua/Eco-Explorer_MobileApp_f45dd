"use client";

import { useState } from "react";
import { LessonContent } from "@/lib/lessonData";
import { motion, AnimatePresence } from "framer-motion";
import { Check, X as XIcon } from "lucide-react";

export default function HabitatGame({ lesson }: { lesson: LessonContent }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [feedback, setFeedback] = useState<"correct" | "wrong" | null>(null);
  const [completed, setCompleted] = useState(false);

  const currentItem = lesson.animalsToSort[currentIndex];

  const handleSort = (habitat: string) => {
    if (feedback) return;

    if (habitat === currentItem.habitat) {
      setFeedback("correct");
      setTimeout(() => {
        if (currentIndex < lesson.animalsToSort.length - 1) {
          setCurrentIndex(currentIndex + 1);
          setFeedback(null);
        } else {
          setCompleted(true);
        }
      }, 800);
    } else {
      setFeedback("wrong");
      setTimeout(() => setFeedback(null), 800);
    }
  };

  if (completed) {
    return (
      <div className="h-full flex flex-col items-center justify-center p-8 text-center space-y-4">
        <div className="bg-emerald-100 p-6 rounded-full text-emerald-600">
          <Check size={48} />
        </div>
        <h3 className="text-2xl font-black uppercase text-slate-900">
          Habitat Expert!
        </h3>
        <p className="text-slate-500 font-medium">
          You&apos;ve correctly sorted all the animals.
        </p>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col p-8 space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-xl font-black uppercase text-slate-400 tracking-widest">
          Habitat Sorting
        </h2>
        <p className="text-slate-500 font-medium">
          Where does this animal live?
        </p>
      </div>

      <div className="flex-1 flex items-center justify-center relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 1.2, opacity: 0 }}
            className="bg-white p-12 rounded-[3rem] shadow-xl border-4 border-slate-50 flex flex-col items-center gap-4 relative"
          >
            <span className="text-7xl">{currentItem.emoji || "🐾"}</span>
            <span className="text-2xl font-black uppercase text-slate-900 tracking-tight">
              {currentItem.animal}
            </span>

            <AnimatePresence>
              {feedback && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className={`absolute inset-0 rounded-[2.8rem] flex items-center justify-center backdrop-blur-sm ${
                    feedback === "correct"
                      ? "bg-emerald-500/20 text-emerald-600"
                      : "bg-red-500/20 text-red-600"
                  }`}
                >
                  {feedback === "correct" ? (
                    <Check size={80} strokeWidth={4} />
                  ) : (
                    <XIcon size={80} strokeWidth={4} />
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="grid grid-cols-1 gap-2.5 lg:gap-3">
        {lesson.habitats.map((habitat) => (
          <button
            key={habitat}
            onClick={() => handleSort(habitat)}
            className="w-full py-3 lg:py-4 px-4 lg:px-6 rounded-xl lg:rounded-2xl bg-slate-100 text-slate-900 font-bold lg:font-black uppercase text-sm lg:text-base hover:bg-primary hover:text-white transition-all border-b-4 border-slate-200 active:border-b-0 active:translate-y-1 shadow-sm hover:shadow-md"
          >
            {habitat}
          </button>
        ))}
      </div>
    </div>
  );
}
