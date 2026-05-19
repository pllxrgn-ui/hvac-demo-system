import { Wrench } from "lucide-react";
import { cn } from "@/lib/utils";

type DemoLogoProps = {
  name: string;
  label: string;
  className?: string;
};

function initialsFromName(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

export function DemoLogo({ name, label, className }: DemoLogoProps) {
  return (
    <div className={cn("flex min-w-0 items-center gap-3", className)}>
      <div className="relative grid size-11 shrink-0 place-items-center rounded-lg bg-[#f05a28] text-white shadow-lg shadow-black/20">
        <span className="text-sm font-black tracking-[-0.02em]">{initialsFromName(name)}</span>
        <Wrench className="absolute -bottom-1 -right-1 size-5 rounded-full bg-[#17201c] p-1 text-white" />
      </div>
      <div className="min-w-0">
        <p className="truncate text-sm font-black uppercase tracking-[0.16em]">{name}</p>
        <p className="text-xs font-medium text-white/62">{label}</p>
      </div>
    </div>
  );
}
