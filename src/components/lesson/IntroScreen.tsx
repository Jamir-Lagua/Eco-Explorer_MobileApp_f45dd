import { LessonContent } from '@/lib/lessonData';
import Image from 'next/image';

export default function IntroScreen({ lesson }: { lesson: LessonContent }) {
  return (
    <div className="h-full flex flex-col items-center p-8 space-y-6 overflow-y-auto custom-scrollbar">
      <div className="w-full max-w-2xl relative aspect-[4/3] rounded-3xl overflow-hidden shadow-xl shadow-slate-200 shrink-0">
        <Image 
          src={lesson.imageUrl} 
          alt={lesson.title} 
          fill 
          className="object-cover" 
          unoptimized 
        />
        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-4 py-2 rounded-2xl shadow-sm text-3xl animate-bounce">
          {lesson.emoji}
        </div>
      </div>
      
      <div className="text-center space-y-4 max-w-2xl">
        <h2 className="text-3xl font-black uppercase text-slate-900 leading-tight">
          {lesson.title}
        </h2>
        <p className="text-slate-600 font-medium text-lg leading-relaxed">
          {lesson.intro}
        </p>
      </div>
    </div>
  );
}
