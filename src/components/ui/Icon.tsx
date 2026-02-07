import { cn } from "@/lib/utils";

interface IconProps {
  name: string;
  className?: string;
  fill?: boolean;
}

export function Icon({ name, className, fill = false }: IconProps) {
  return (
    <span
      className={cn(
        "material-symbols-outlined select-none",
        fill && "fill-1",
        className
      )}
    >
      {name}
    </span>
  );
}
