import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "primary" | "success" | "warning" | "error" | "info" | "neutral";
  className?: string;
}

export function Badge({ children, variant = "neutral", className }: BadgeProps) {
  const variants = {
    primary: "bg-primary/10 text-primary",
    success: "bg-success-green/10 text-success-green",
    warning: "bg-warning-amber/10 text-warning-amber",
    error: "bg-waste-red/10 text-waste-red",
    info: "bg-info-blue/10 text-info-blue",
    neutral: "bg-slate-100 text-slate-500",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
