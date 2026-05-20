import { Car, CarTaxiFront } from "lucide-react";
import { licenceThemes } from "@/lib/licence-themes";
import { cn } from "@/lib/utils";

const vehicles = [
  {
    Icon: Car,
    theme: licenceThemes.b,
    className:
      "left-[-4%] top-[38%] rotate-[-14deg] sm:left-[2%] sm:top-[32%] lg:left-[4%]",
  },
  {
    Icon: CarTaxiFront,
    theme: licenceThemes.taxi,
    className:
      "right-[-6%] top-[22%] rotate-[10deg] sm:right-[0%] sm:top-[18%] lg:right-[2%]",
  },
] as const;

export function HeroVehicleDecor() {
  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden>
      {vehicles.map(({ Icon, theme, className }) => (
        <div
          key={theme.id}
          className={cn("absolute", className)}
        >
          <div
            className={cn(
              "absolute inset-0 scale-110 rounded-full blur-3xl",
              theme.id === "b" ? "bg-pink-500/20" : "bg-yellow-400/20"
            )}
          />
          <Icon
            className={cn(
              "relative size-56 sm:size-72 lg:size-[22rem]",
              theme.heroVehicle,
              theme.heroVehicleGlow
            )}
            strokeWidth={0.65}
          />
        </div>
      ))}
    </div>
  );
}
