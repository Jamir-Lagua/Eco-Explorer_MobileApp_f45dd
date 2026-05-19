"use client";

import { useStore } from "@/store/useStore";
import { Card } from "@/components/ui/Card";
import { User, Award, Zap, Calendar, RotateCcw, LogOut } from "lucide-react";
import { useHasHydrated } from "@/hooks/useHasHydrated";
import { useAuth } from "@/components/auth/AuthProvider";
import AuthScreen from "@/components/auth/AuthScreen";
import MusicPlayer from "@/components/audio/MusicPlayer";
import Image from "next/image";

export default function ProfilePage() {
  const { xp, level, streak, completedLessons, resetProgress } = useStore();
  const hasHydrated = useHasHydrated();
  const { user, logout } = useAuth();

  if (!hasHydrated) return null;

  const stats = [
    {
      label: "Total XP",
      value: xp + (level - 1) * 100,
      icon: Zap,
      color: "text-amber-500",
    },
    {
      label: "Day Streak",
      value: streak,
      icon: Calendar,
      color: "text-emerald-500",
    },
    {
      label: "Lessons",
      value: completedLessons.length,
      icon: Award,
      color: "text-blue-500",
    },
  ];

  if (!user) {
    return (
      <div className="p-6 lg:p-12 max-w-5xl mx-auto flex items-center justify-center min-h-[calc(100vh-100px)]">
        <AuthScreen />
      </div>
    );
  }

  return (
    <div className="p-6 lg:p-12 space-y-8 lg:space-y-12 max-w-5xl mx-auto">
      <MusicPlayer />
      <header className="flex flex-col lg:flex-row items-center lg:items-start gap-6 lg:gap-10 py-8 lg:py-12 border-b border-slate-50">
        <div className="w-24 h-24 lg:w-40 lg:h-40 bg-slate-100 rounded-full flex items-center justify-center border-4 border-white shadow-md overflow-hidden relative">
          {user?.photoURL ? (
            <Image
              src={user.photoURL}
              alt={user.displayName || "User"}
              fill
              className="object-cover"
            />
          ) : (
            <User size={48} className="text-slate-400 lg:scale-150" />
          )}
        </div>
        <div className="text-center lg:text-left space-y-2">
          <h1 className="text-2xl lg:text-4xl font-black uppercase text-slate-900 tracking-tighter">
            {user?.displayName || "Eco Explorer"}
          </h1>
          <p className="text-emerald-600 font-black uppercase text-xs lg:text-sm tracking-widest bg-emerald-50 px-4 py-1.5 rounded-full inline-block">
            Level {level} Junior Biologist
          </p>
          {user?.email && (
            <p className="text-slate-400 text-xs lg:text-sm font-medium">
              {user.email}
            </p>
          )}
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card
              key={stat.label}
              className="flex flex-col items-center justify-center p-8 lg:p-10 border-2 border-slate-50 hover:border-primary/20 transition-colors shadow-sm"
            >
              <div
                className={`${stat.color} bg-slate-50 p-6 rounded-3xl mb-6 shadow-inner`}
              >
                <Icon size={32} />
              </div>
              <div className="text-center">
                <p className="text-slate-400 font-black uppercase text-[10px] lg:text-xs tracking-widest mb-1">
                  {stat.label}
                </p>
                <p className="text-3xl lg:text-4xl font-black text-slate-900">
                  {stat.value}
                </p>
              </div>
            </Card>
          );
        })}
      </div>

      <div className="pt-8 space-y-2">
        {user && (
          <button
            onClick={() => logout()}
            className="w-full flex items-center justify-center gap-2 py-4 text-slate-400 font-bold hover:text-slate-600 transition-colors"
          >
            <LogOut size={18} />
            Sign Out
          </button>
        )}
        <button
          onClick={() => {
            if (
              confirm(
                "Are you sure you want to reset all your progress? This cannot be undone.",
              )
            ) {
              resetProgress();
            }
          }}
          className="w-full flex items-center justify-center gap-2 py-4 text-slate-400/50 font-bold hover:text-red-500 transition-colors text-xs"
        >
          <RotateCcw size={14} />
          Reset Progress
        </button>
      </div>
    </div>
  );
}
