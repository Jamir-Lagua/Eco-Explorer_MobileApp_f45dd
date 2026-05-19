"use client";

import { useState } from "react";
import { LessonContent } from "@/lib/lessonData";
import { Check, X as XIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export default function QuizScreen({ lesson }: { lesson: LessonContent }) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [completed, setCompleted] = useState(false);

  const question = lesson.quiz[currentQuestion];

  const handleSelect = (index: number) => {
    if (selectedOption !== null) return;

    setSelectedOption(index);
    const correct = index === question.correctAnswer;
    setIsCorrect(correct);

    setTimeout(() => {
      if (currentQuestion < lesson.quiz.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedOption(null);
        setIsCorrect(null);
      } else {
        setCompleted(true);
      }
    }, 1500);
  };

  if (completed) {
    return (
      <div className="h-full flex flex-col items-center justify-center p-8 text-center space-y-4">
        <div className="bg-amber-100 p-6 rounded-full text-amber-600">
          <Check size={48} />
        </div>
        <h3 className="text-2xl font-black uppercase text-slate-900">
          Quiz Complete!
        </h3>
        <p className="text-slate-500 font-medium">
          You&apos;ve finished the knowledge check.
        </p>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col p-8 space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-xl font-black uppercase text-slate-400 tracking-widest">
          Knowledge Check
        </h2>
        <div className="flex justify-center gap-1">
          {lesson.quiz.map((_, i) => (
            <div
              key={i}
              className={cn(
                "h-1.5 w-8 rounded-full transition-colors",
                i < currentQuestion
                  ? "bg-primary"
                  : i === currentQuestion
                    ? "bg-slate-300"
                    : "bg-slate-100",
              )}
            />
          ))}
        </div>
      </div>

      <div className="flex-1 space-y-6">
        <h3 className="text-xl font-black text-slate-900 leading-tight">
          {question.question}
        </h3>

        <div className="space-y-2.5 lg:space-y-3">
          {question.options.map((option, index) => {
            const isSelected = selectedOption === index;
            const isRight = index === question.correctAnswer;
            const showResult =
              isSelected || (selectedOption !== null && isRight);

            return (
              <button
                key={index}
                onClick={() => handleSelect(index)}
                disabled={selectedOption !== null}
                className={cn(
                  "w-full p-3.5 lg:p-4 rounded-xl lg:rounded-2xl text-left font-bold lg:font-black transition-all border-2 text-sm lg:text-base",
                  !showResult &&
                    "bg-white border-slate-100 hover:border-primary hover:shadow-sm",
                  isSelected &&
                    isCorrect &&
                    "bg-emerald-50 border-emerald-500 text-emerald-700",
                  isSelected &&
                    !isCorrect &&
                    "bg-red-50 border-red-500 text-red-700",
                  !isSelected &&
                    showResult &&
                    isRight &&
                    "bg-emerald-50 border-emerald-500 text-emerald-700",
                )}
              >
                <div className="flex justify-between items-center">
                  <span>{option}</span>
                  {isSelected && isCorrect && (
                    <Check size={18} className="lg:w-5 lg:h-5" />
                  )}
                  {isSelected && !isCorrect && (
                    <XIcon size={18} className="lg:w-5 lg:h-5" />
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
