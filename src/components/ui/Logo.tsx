import { Star } from "lucide-react";

interface LogoProps {
  size?: "sm" | "md" | "lg" | "xl";
  withText?: boolean;
}

export function Logo({ size = "md", withText = false }: LogoProps) {
  const sizeMap = {
    sm: { icon: 32, bg: "p-2" },
    md: { icon: 48, bg: "p-3" },
    lg: { icon: 64, bg: "p-4" },
    xl: { icon: 80, bg: "p-5" },
  };

  const textSizeMap = {
    sm: "text-lg",
    md: "text-2xl",
    lg: "text-4xl",
    xl: "text-5xl",
  };

  const current = sizeMap[size];
  const textSize = textSizeMap[size];

  if (withText) {
    return (
      <div className="flex items-center gap-2">
        <div
          className={`bg-gradient-to-br from-amber-100 to-emerald-100 rounded-full shadow-lg ${current.bg}`}
        >
          <Star
            size={current.icon}
            className="text-amber-500 fill-amber-500"
            strokeWidth={1}
          />
        </div>
        <h1
          className={`font-black text-slate-900 tracking-tighter ${textSize}`}
        >
          ECO<span className="text-emerald-500">EXPLORER</span>
        </h1>
      </div>
    );
  }

  return (
    <div
      className={`bg-gradient-to-br from-amber-100 to-emerald-100 rounded-full shadow-lg ${current.bg}`}
    >
      <Star
        size={current.icon}
        className="text-amber-500 fill-amber-500"
        strokeWidth={1}
      />
    </div>
  );
}
