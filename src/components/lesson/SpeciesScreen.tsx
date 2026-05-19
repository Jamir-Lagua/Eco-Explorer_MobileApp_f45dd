"use client";

import { useState } from "react";
import { LessonContent, Species } from "@/lib/lessonData";
import { motion, AnimatePresence } from "framer-motion";
import { X, Info } from "lucide-react";
import { cn } from "@/lib/utils";

export default function SpeciesScreen({ lesson }: { lesson: LessonContent }) {
  const [selectedSpecies, setSelectedSpecies] = useState<Species | null>(null);

  return (
    <div className="h-full p-8 space-y-6">
      <h2 className="text-xl font-black uppercase text-slate-400 tracking-widest text-center">
        Native Species
      </h2>
      <div className="grid grid-cols-2 gap-3 lg:gap-4">
        {lesson.species.map((s) => (
          <button
            key={s.name}
            onClick={() => setSelectedSpecies(s)}
            className="flex flex-col items-center bg-slate-50 p-3 lg:p-5 rounded-2xl lg:rounded-3xl border-2 border-transparent hover:border-primary transition-all active:scale-95 hover:shadow-sm"
          >
            <div className="w-full aspect-square bg-white rounded-lg lg:rounded-2xl mb-2 lg:mb-3 overflow-hidden border border-slate-100 flex items-center justify-center relative">
              <span className="text-5xl lg:text-6xl">{s.image}</span>
            </div>
            <span className="font-black text-slate-900 uppercase text-[9px] lg:text-[10px] text-center leading-tight">
              {s.name}
            </span>
          </button>
        ))}
      </div>

      <AnimatePresence>
        {selectedSpecies && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-6"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-white w-full rounded-3xl overflow-hidden shadow-2xl"
            >
              <div className="p-6 space-y-4">
                <div className="flex justify-between items-start">
                  <div className="w-24 h-24 rounded-2xl overflow-hidden border-2 border-slate-50 shadow-sm flex items-center justify-center bg-slate-50 relative">
                    <span className="text-6xl">{selectedSpecies.image}</span>
                  </div>
                  <button
                    onClick={() => setSelectedSpecies(null)}
                    className="p-2 bg-slate-100 rounded-full text-slate-500"
                  >
                    <X size={20} />
                  </button>
                </div>
                <div>
                  <h3 className="text-2xl font-black uppercase text-slate-900">
                    {selectedSpecies.name}
                  </h3>
                  <p className="text-slate-500 font-bold italic text-sm">
                    {selectedSpecies.scientificName}
                  </p>
                </div>

                <div className="flex gap-2">
                  <span
                    className={cn(
                      "px-3 py-1 rounded-full text-[10px] font-black uppercase border",
                      selectedSpecies.status === "Critical"
                        ? "bg-red-50 text-red-600 border-red-100"
                        : selectedSpecies.status === "Endangered"
                          ? "bg-orange-50 text-orange-600 border-orange-100"
                          : "bg-emerald-50 text-emerald-600 border-emerald-100",
                    )}
                  >
                    {selectedSpecies.status}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="bg-slate-50 p-3 rounded-2xl">
                    <p className="font-bold text-slate-400 uppercase mb-1">
                      Habitat
                    </p>
                    <p className="font-black text-slate-700">
                      {selectedSpecies.habitat}
                    </p>
                  </div>
                  <div className="bg-slate-50 p-3 rounded-2xl">
                    <p className="font-bold text-slate-400 uppercase mb-1">
                      Diet
                    </p>
                    <p className="font-black text-slate-700">
                      {selectedSpecies.diet}
                    </p>
                  </div>
                </div>

                <div className="bg-amber-50 p-4 rounded-2xl border border-amber-100 flex gap-3">
                  <Info size={18} className="text-amber-500 shrink-0" />
                  <p className="text-xs font-medium text-amber-800 leading-relaxed">
                    {selectedSpecies.funFact}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
