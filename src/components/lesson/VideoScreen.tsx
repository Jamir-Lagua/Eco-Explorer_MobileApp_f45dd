"use client";

import { useState } from "react";
import { LessonContent } from "@/lib/lessonData";
import { BookOpen, CheckCircle2, HelpCircle, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function VideoScreen({
  lesson,
  onComplete,
}: {
  lesson: LessonContent;
  onComplete?: () => void;
}) {
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isCorrect, setIsCorrect] = useState(false);
  const [showError, setShowError] = useState(false);

  // Verification question: We'll use the first quiz question as the "reading check"
  // or a custom simple one. Let's use a standard one for all lessons for now
  // or pull from the lesson data if we want to be specific.
  const verificationQuestion = {
    question: `To unlock the rest of this adventure, confirm: What is the main focus of the "${lesson.title}" module?`,
    options: [
      "Cooking local recipes",
      lesson.description,
      "How to build a city",
      "Playing mobile games",
    ],
    correctAnswer: 1, // The description is always the 2nd option
  };

  const handleVerify = (index: number) => {
    setSelectedOption(index);
    if (index === verificationQuestion.correctAnswer) {
      setIsCorrect(true);
      setShowError(false);
      if (onComplete) onComplete();
    } else {
      setIsCorrect(false);
      setShowError(true);
    }
  };

  return (
    <div className="h-full flex flex-col p-8 space-y-6 overflow-y-auto custom-scrollbar">
      <div className="text-center space-y-2">
        <h2 className="text-xl font-black uppercase text-slate-400 tracking-widest">
          Module Summary
        </h2>
        <p className="text-slate-500 font-medium italic">
          Read carefully to unlock the next part!
        </p>
      </div>

      {/* Reading Content Area */}
      <div className="bg-white border-2 border-slate-100 rounded-3xl p-6 shadow-sm space-y-4">
        <div className="flex items-center gap-3 text-emerald-600">
          <BookOpen size={24} />
          <h3 className="font-black uppercase tracking-tight text-lg">
            Key Concepts
          </h3>
        </div>
        <div className="space-y-4 text-slate-600 leading-relaxed font-medium">
          <p>
            In this module about{" "}
            <span className="text-emerald-600 font-bold">{lesson.title}</span>,
            we explore one of the Philippines' most vital ecosystems.
          </p>
          <p>{lesson.intro}</p>
          <p className="bg-slate-50 p-4 rounded-2xl border border-slate-100 text-sm">
            <span className="font-bold text-slate-900 block mb-1">
              Quick Fact:
            </span>
            {lesson.species[0]?.funFact ||
              "The Philippines is one of the world's most biodiverse countries!"}
          </p>
        </div>
      </div>

      {/* Verification Question Area */}
      <div className="space-y-4 pt-4">
        <div className="flex items-center gap-2">
          <HelpCircle size={20} className="text-primary" />
          <h4 className="font-black uppercase text-slate-400 text-xs tracking-widest">
            Verification Question
          </h4>
        </div>

        <p className="text-slate-700 font-bold leading-snug">
          {verificationQuestion.question}
        </p>

        <div className="grid gap-2.5 lg:gap-3">
          {verificationQuestion.options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleVerify(index)}
              disabled={isCorrect}
              className={`w-full p-3.5 lg:p-4 rounded-xl lg:rounded-2xl text-left text-sm lg:text-base font-bold lg:font-black transition-all border-2 ${
                selectedOption === index
                  ? index === verificationQuestion.correctAnswer
                    ? "bg-emerald-50 border-emerald-500 text-emerald-700"
                    : "bg-red-50 border-red-500 text-red-700"
                  : "bg-slate-50 border-slate-100 text-slate-600 hover:border-slate-300 hover:shadow-sm"
              }`}
            >
              <div className="flex items-center justify-between">
                <span>{option}</span>
                {selectedOption === index &&
                  (index === verificationQuestion.correctAnswer ? (
                    <CheckCircle2 size={18} />
                  ) : (
                    <AlertCircle size={18} />
                  ))}
              </div>
            </button>
          ))}
        </div>

        <AnimatePresence>
          {showError && (
            <motion.p
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center text-red-500 text-xs font-bold"
            >
              Oops! That&apos;s not quite right. Read the module again!
            </motion.p>
          )}
          {isCorrect && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-emerald-500 text-white p-4 rounded-2xl flex items-center justify-center gap-3 shadow-lg shadow-emerald-100"
            >
              <CheckCircle2 size={24} />
              <span className="font-black uppercase tracking-tight">
                Verified! You can now continue.
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
