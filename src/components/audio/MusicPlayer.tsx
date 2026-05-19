"use client";

import { useEffect, useRef, useState } from "react";
import { useStore } from "@/store/useStore";
import { useAuth } from "@/components/auth/AuthProvider";
import { Volume2, VolumeX } from "lucide-react";
import { usePathname } from "next/navigation";

export default function MusicPlayer() {
  const { user } = useAuth();
  const { isMuted, toggleMute } = useStore();
  const pathname = usePathname();
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [hasInteracted, setHasInteracted] = useState(false);

  // Background music URL (Tropical Nature Music)
  const bgMusicUrl =
    "https://assets.mixkit.co/music/preview/mixkit-morning-sunrise-2474.mp3";

  useEffect(() => {
    // Play music if not muted and has interacted
    if (!isMuted && hasInteracted) {
      audioRef.current
        ?.play()
        .catch((err) => console.log("Autoplay blocked or failed", err));
    } else {
      audioRef.current?.pause();
    }
  }, [isMuted, hasInteracted]);

  // Handle first interaction to allow autoplay
  useEffect(() => {
    const handleFirstInteraction = () => {
      setHasInteracted(true);
      window.removeEventListener("click", handleFirstInteraction);
      window.removeEventListener("touchstart", handleFirstInteraction);
    };

    window.addEventListener("click", handleFirstInteraction);
    window.addEventListener("touchstart", handleFirstInteraction);

    return () => {
      window.removeEventListener("click", handleFirstInteraction);
      window.removeEventListener("touchstart", handleFirstInteraction);
    };
  }, []);

  // Hide the floating toggle on certain pages if needed, but usually good to have it everywhere
  const isLessonActive = pathname.match(/^\/lessons\/[a-zA-Z0-9_-]+$/);

  return (
    <>
      <audio ref={audioRef} src={bgMusicUrl} loop />

      <button
        onClick={toggleMute}
        className={`fixed ${isLessonActive ? "top-6 right-20" : "top-6 right-6"} z-[60] p-3 rounded-2xl shadow-lg transition-all active:scale-95 ${
          isMuted
            ? "bg-slate-200 text-slate-500"
            : "bg-emerald-500 text-white shadow-emerald-100"
        }`}
        title={isMuted ? "Unmute Music" : "Mute Music"}
        aria-label={
          isMuted ? "Unmute background music" : "Mute background music"
        }
        aria-pressed={!isMuted}
        type="button"
      >
        {isMuted ? (
          <VolumeX size={20} aria-hidden="true" />
        ) : (
          <Volume2 size={20} aria-hidden="true" />
        )}
      </button>
    </>
  );
}
