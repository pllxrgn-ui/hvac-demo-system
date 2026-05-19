import {
  Bubbles,
  Building2,
  Car,
  Fan,
  Gauge,
  HeartPulse,
  Home,
  PawPrint,
  Pill,
  Snowflake,
  Sparkles,
  Stethoscope,
  Thermometer,
  Wrench,
} from "lucide-react";
import type { ComponentType, SVGProps } from "react";
import { cn } from "@/lib/utils";

type DoodlePatternVariant =
  | "hvac-emergency"
  | "hvac-residential"
  | "hvac-install"
  | "hvac-maintenance"
  | "hvac-commercial"
  | "automotive"
  | "cleaning"
  | "veterinary"
  | "healthcare";

type DoodlePatternProps = {
  variant: DoodlePatternVariant;
  className?: string;
};

type DoodleIcon = ComponentType<SVGProps<SVGSVGElement>>;

const variantIcons: Record<DoodlePatternVariant, DoodleIcon[]> = {
  "hvac-emergency": [Thermometer, Fan, Snowflake, Wrench],
  "hvac-residential": [Home, Fan, Sparkles, Thermometer],
  "hvac-install": [Snowflake, Gauge, Wrench, Fan],
  "hvac-maintenance": [Gauge, Fan, Wrench, Sparkles],
  "hvac-commercial": [Building2, Fan, Gauge, Snowflake],
  automotive: [Wrench, Gauge, Car, Wrench],
  cleaning: [Bubbles, Sparkles, Home, Bubbles],
  veterinary: [PawPrint, HeartPulse, Stethoscope, PawPrint],
  healthcare: [Pill, HeartPulse, Stethoscope, Pill],
};

const doodlePositions = [
  "left-[4%] top-[8%] rotate-[-12deg]",
  "left-[18%] top-[18%] rotate-[9deg]",
  "left-[34%] top-[7%] rotate-[-18deg]",
  "left-[52%] top-[14%] rotate-[14deg]",
  "right-[18%] top-[7%] rotate-[-7deg]",
  "right-[5%] top-[19%] rotate-[13deg]",
  "left-[8%] top-[40%] rotate-[18deg]",
  "left-[25%] top-[52%] rotate-[-10deg]",
  "left-[44%] top-[42%] rotate-[8deg]",
  "right-[30%] top-[50%] rotate-[-16deg]",
  "right-[8%] top-[42%] rotate-[11deg]",
  "left-[3%] bottom-[12%] rotate-[7deg]",
  "left-[20%] bottom-[5%] rotate-[-16deg]",
  "left-[39%] bottom-[15%] rotate-[12deg]",
  "right-[36%] bottom-[6%] rotate-[-8deg]",
  "right-[17%] bottom-[18%] rotate-[16deg]",
  "right-[4%] bottom-[8%] rotate-[-12deg]",
  "left-[58%] bottom-[30%] rotate-[20deg]",
];

export function DoodlePattern({ variant, className }: DoodlePatternProps) {
  const icons = variantIcons[variant];

  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 overflow-hidden opacity-45", className)}
    >
      {doodlePositions.map((position, index) => {
        const Icon = icons[index % icons.length];
        const sizeClass = index % 3 === 0 ? "size-12 md:size-16" : index % 3 === 1 ? "size-9 md:size-12" : "size-14 md:size-18";

        return (
          <Icon
            key={`${variant}-${position}`}
            className={cn(
              "absolute stroke-[1.15] text-current opacity-[0.08]",
              sizeClass,
              position,
            )}
          />
        );
      })}
    </div>
  );
}
