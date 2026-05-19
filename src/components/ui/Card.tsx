import { cn } from "@/lib/utils";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export function Card({ children, className, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "bg-white rounded-3xl p-6 shadow-sm border border-slate-50",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
