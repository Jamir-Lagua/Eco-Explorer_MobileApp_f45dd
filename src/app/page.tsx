'use client';

import { useStore } from '@/store/useStore';
import { Card } from '@/components/ui/Card';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Flame, Trophy, Play, Info } from 'lucide-react';
import Link from 'next/link';
import { useHasHydrated } from '@/hooks/useHasHydrated';

export default function HomePage() {
  const { xp, level, streak } = useStore();
  const hasHydrated = useHasHydrated();
  const nextLevelXp = level * 100;

  if (!hasHydrated) return null;

  return (
    <div className="p-6 lg:p-12 space-y-8 lg:space-y-12 max-w-5xl mx-auto">
      {/* Header */}
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl lg:text-4xl font-black uppercase text-slate-900 tracking-tighter">Mabuhay!</h1>
          <p className="text-slate-500 font-medium lg:text-lg">Ready to explore today?</p>
        </div>
        <div className="flex items-center gap-2 bg-amber-50 px-4 py-2 rounded-2xl border border-amber-100 shadow-sm">
          <Flame size={24} className="text-amber-500 fill-amber-500" />
          <span className="font-black text-amber-700 text-lg">{streak}</span>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        <div className="space-y-8">
          {/* Level Progress */}
          <Card className="bg-gradient-to-br from-emerald-500 to-emerald-600 text-white border-none shadow-xl shadow-emerald-100 p-8">
            <div className="flex justify-between items-end mb-6">
              <div>
                <p className="text-emerald-100 font-bold uppercase text-xs tracking-widest mb-1">Current Level</p>
                <h2 className="text-5xl font-black">Level {level}</h2>
              </div>
              <div className="bg-white/20 p-3 rounded-2xl backdrop-blur-sm">
                <Trophy size={32} />
              </div>
            </div>
            <ProgressBar value={xp} max={nextLevelXp} color="bg-white" className="bg-white/20 h-3" />
            <p className="mt-3 text-right text-xs font-black text-emerald-100 italic uppercase tracking-wider">
              {nextLevelXp - xp} XP to next level
            </p>
          </Card>

          {/* Daily Tip (Desktop: moved here) */}
          <div className="hidden lg:block space-y-4">
            <h3 className="font-black uppercase text-slate-400 text-sm tracking-widest">Eco Tip of the Day</h3>
            <Card className="bg-white border-slate-100 p-8 shadow-sm">
              <div className="flex gap-4">
                <div className="text-amber-500 mt-1 bg-amber-50 p-3 rounded-2xl">
                  <Info size={24} />
                </div>
                <div>
                  <p className="text-slate-600 font-bold text-lg leading-relaxed">
                    Did you know? The Philippines is one of the world&apos;s 18 megadiverse countries, containing two-thirds of the Earth&apos;s biodiversity!
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>

        <div className="space-y-8">
          {/* Next Adventure */}
          <div className="space-y-4">
            <h3 className="font-black uppercase text-slate-400 text-sm tracking-widest">Next Adventure</h3>
            <Link href="/lessons/rainforest" className="block group">
              <Card className="flex items-center gap-6 p-8 hover:border-primary transition-all cursor-pointer shadow-sm hover:shadow-md hover:-translate-y-1">
                <div className="bg-emerald-100 text-emerald-600 p-6 rounded-3xl group-hover:bg-primary group-hover:text-white transition-colors">
                  <Play size={32} fill="currentColor" />
                </div>
                <div className="flex-1">
                  <h4 className="text-xl font-black text-slate-900 uppercase">Philippine Rainforests</h4>
                  <p className="text-slate-500 font-medium">Learn about the &apos;Lung of the Earth&apos;.</p>
                </div>
              </Card>
            </Link>
          </div>

          {/* Daily Tip (Mobile: visible here) */}
          <div className="lg:hidden space-y-4">
            <h3 className="font-black uppercase text-slate-400 text-sm tracking-widest">Eco Tip of the Day</h3>
            <Card className="bg-slate-50 border-slate-200">
              <div className="flex gap-3">
                <div className="text-amber-500 mt-1">
                  <Info size={20} />
                </div>
                <p className="text-slate-600 font-medium leading-relaxed">
                  Did you know? The Philippines is one of the world&apos;s 18 megadiverse countries, containing two-thirds of the Earth&apos;s biodiversity!
                </p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
