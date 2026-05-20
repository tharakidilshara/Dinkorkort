import { Sparkles } from "lucide-react";
import { HeroVehicleDecor } from "@/components/home/hero-vehicle-decor";
import { licenceThemes } from "@/lib/licence-themes";

type HomeHeroProps = {
  eyebrow: string;
  title: string;
  subtitle: string;
  chooseLicence: string;
  chooseLicenceHint: string;
  statFree: string;
  statModes: string;
  statLicences: string;
};

export function HomeHero({
  eyebrow,
  title,
  subtitle,
  chooseLicence,
  chooseLicenceHint,
  statFree,
  statModes,
  statLicences,
}: HomeHeroProps) {
  const stats = [statFree, statModes, statLicences];

  return (
    <section className="relative overflow-hidden border-b border-white/10">
      <div className="absolute inset-0 bg-[#0f1219]" aria-hidden />
      <div
        className={cnBlob(licenceThemes.b.heroBlob, "-left-32 top-0 size-[420px]")}
        aria-hidden
      />
      <div
        className={cnBlob(licenceThemes.taxi.heroBlob, "-right-24 top-1/4 size-[380px]")}
        aria-hidden
      />
      <div
        className="absolute bottom-0 left-1/2 size-[500px] -translate-x-1/2 rounded-full bg-pink-500/5 blur-[120px]"
        aria-hidden
      />

      <HeroVehicleDecor />

      <div className="relative z-10 mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6 sm:pb-20 sm:pt-14 lg:pt-16">
        <div className="inline-flex items-center gap-2 rounded-full border border-pink-400/20 bg-pink-500/10 px-3 py-1 text-sm text-pink-100/90 backdrop-blur-sm">
          <Sparkles className="size-3.5 text-yellow-300" aria-hidden />
          {eyebrow}
        </div>

        <h1 className="mt-6 max-w-3xl font-heading text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.1]">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/65 sm:text-xl">
          {subtitle}
        </p>

        <ul className="mt-10 flex flex-wrap gap-3">
          {stats.map((stat, i) => (
            <li
              key={stat}
              className={
                i === 0
                  ? "rounded-xl border border-pink-400/25 bg-pink-500/10 px-4 py-2.5 text-sm font-medium text-pink-100 backdrop-blur-sm"
                  : i === 2
                    ? "rounded-xl border border-yellow-400/25 bg-yellow-500/10 px-4 py-2.5 text-sm font-medium text-yellow-100 backdrop-blur-sm"
                    : "rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-medium text-white/90 backdrop-blur-sm"
              }
            >
              {stat}
            </li>
          ))}
        </ul>

        <div className="mt-12 border-t border-white/10 pt-10 sm:mt-14 sm:pt-12">
          <h2 className="font-heading text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {chooseLicence}
          </h2>
          <p className="mt-2 max-w-lg text-base text-white/60 sm:text-lg">
            {chooseLicenceHint}
          </p>
        </div>
      </div>
    </section>
  );
}

function cnBlob(colorClass: string, position: string) {
  return `absolute rounded-full blur-[100px] ${colorClass} ${position}`;
}
