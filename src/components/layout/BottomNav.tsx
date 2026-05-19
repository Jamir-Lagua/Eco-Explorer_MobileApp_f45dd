'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, BookOpen, MessageCircle, User } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function BottomNav() {
  const pathname = usePathname();

  // Hide Nav during lessons or on the welcome page
  const isLessonActive = pathname.match(/^\/lessons\/[a-zA-Z0-9_-]+$/);
  const isWelcomePage = pathname === '/welcome';
  if (isLessonActive || isWelcomePage) return null;

  const navItems = [
    { label: 'Home', href: '/', icon: Home },
    { label: 'Lessons', href: '/lessons', icon: BookOpen },
    { label: 'Tutor', href: '/tutor', icon: MessageCircle },
    { label: 'Profile', href: '/profile', icon: User },
  ];

  return (
    <>
      {/* Mobile Bottom Bar */}
      <nav className="fixed bottom-0 left-0 right-0 lg:hidden bg-white border-t border-slate-100 px-6 py-3 flex justify-between items-center z-50">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.label}
              href={item.href}
              className={cn(
                "flex flex-col items-center gap-1 transition-colors",
                isActive ? "text-primary" : "text-slate-400 hover:text-slate-600"
              )}
            >
              <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
              <span className="text-[10px] font-bold uppercase tracking-wider">
                {item.label}
              </span>
            </Link>
          );
        })}
      </nav>

      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-64 bg-white border-r border-slate-100 p-8 z-50 sticky top-0 h-screen">
        <div className="mb-12">
          <h1 className="text-2xl font-black text-slate-900 tracking-tighter">
            ECO<span className="text-primary">EXPLORER</span>
          </h1>
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Biodiversity Guide</p>
        </div>

        <nav className="flex-1 space-y-4">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.label}
                href={item.href}
                className={cn(
                  "flex items-center gap-4 px-6 py-4 rounded-2xl transition-all font-black uppercase text-sm tracking-tight",
                  isActive 
                    ? "bg-emerald-50 text-primary shadow-sm shadow-emerald-100/50" 
                    : "text-slate-400 hover:bg-slate-50 hover:text-slate-600"
                )}
              >
                <Icon size={20} strokeWidth={isActive ? 2.5 : 2} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="pt-8 border-t border-slate-50">
          <div className="bg-slate-50 p-6 rounded-3xl">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Pro Tip</p>
            <p className="text-xs font-bold text-slate-600 leading-relaxed">
              Log in to sync your XP across devices!
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}
