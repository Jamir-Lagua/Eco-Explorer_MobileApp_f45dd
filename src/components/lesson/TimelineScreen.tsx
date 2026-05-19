import { LessonContent } from '@/lib/lessonData';

export default function TimelineScreen({ lesson }: { lesson: LessonContent }) {
  return (
    <div className="h-full overflow-y-auto p-8 space-y-8">
      <h2 className="text-xl font-black uppercase text-slate-400 tracking-widest text-center">
        Ecosystem History
      </h2>
      <div className="relative border-l-4 border-emerald-100 ml-4 py-4 space-y-12">
        {lesson.timeline.map((item, index) => (
          <div key={index} className="relative pl-8">
            <div className="absolute -left-[14px] top-0 w-6 h-6 bg-emerald-500 rounded-full border-4 border-white shadow-sm" />
            <span className="block text-emerald-600 font-black uppercase text-sm mb-1">
              {item.year}
            </span>
            <p className="text-slate-700 font-medium leading-relaxed bg-slate-50 p-4 rounded-2xl border border-slate-100">
              {item.event}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
