'use client';

import { lessons } from '@/lib/lessonData';
import { useStore } from '@/store/useStore';
import { Card } from '@/components/ui/Card';
import { CheckCircle2, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { useHasHydrated } from '@/hooks/useHasHydrated';
import Image from 'next/image';

export default function LessonsPage() {
  const { completedLessons } = useStore();
  const hasHydrated = useHasHydrated();

  if (!hasHydrated) return null;

  return (
    <div className="p-6 lg:p-12 space-y-8 lg:space-y-12 max-w-5xl mx-auto">
      <header>
        <h1 className="text-2xl lg:text-4xl font-black uppercase text-slate-900 tracking-tighter">Curriculum</h1>
        <p className="text-slate-500 font-medium lg:text-lg">Master every ecosystem!</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
        {lessons.map((lesson) => {
          const isCompleted = completedLessons.includes(lesson.id);
          return (
            <Link key={lesson.id} href={`/lessons/${lesson.id}`} className="block group">
              <Card
                className={cn(
                  "flex items-center gap-4 lg:gap-6 p-4 lg:p-6 transition-all hover:scale-[1.02] active:scale-[0.98] border-2 shadow-sm hover:shadow-md overflow-hidden relative",
                  isCompleted 
                    ? "border-emerald-100 bg-emerald-50/20" 
                    : "border-slate-50 hover:border-emerald-200"
                )}
              >
                <div className="relative w-20 h-20 lg:w-28 lg:h-28 rounded-2xl overflow-hidden shrink-0 border border-slate-100 shadow-sm bg-slate-100">
                  <Image 
                    src={lesson.imageUrl} 
                    alt={lesson.title} 
                    fill 
                    className="object-cover group-hover:scale-110 transition-transform duration-500" 
                    unoptimized 
                  />
                  <div className="absolute top-1 left-1 bg-white/80 backdrop-blur-sm p-1 rounded-lg shadow-sm text-sm">
                    {lesson.emoji}
                  </div>
                </div>
                
                <div className="flex-1 z-10">
                  <h3 className="font-black text-slate-900 uppercase leading-tight lg:text-xl">{lesson.title}</h3>
                  <p className="text-slate-500 text-xs lg:text-sm font-medium line-clamp-2 mt-1">{lesson.description}</p>
                </div>
                
                <div className="bg-slate-50 p-2 rounded-full group-hover:bg-emerald-500 group-hover:text-white transition-colors z-10 shrink-0">
                  {isCompleted ? (
                    <CheckCircle2 size={24} className="text-emerald-500 group-hover:text-white" />
                  ) : (
                    <ChevronRight size={24} className="text-slate-300 group-hover:text-white" />
                  )}
                </div>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
