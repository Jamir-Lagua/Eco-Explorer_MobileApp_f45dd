import { lessons } from '@/lib/lessonData';
import LessonClient from './LessonClient';

export async function generateStaticParams() {
  return lessons.map((lesson) => ({
    id: lesson.id,
  }));
}

export default function LessonPage({ params }: { params: Promise<{ id: string }> }) {
  return <LessonClient params={params} />;
}
