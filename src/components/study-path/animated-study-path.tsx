"use client";

import { useEffect, useRef, useState } from "react";
import {
  BookOpen,
  ClipboardCheck,
  ExternalLink,
  Shuffle,
  Target,
} from "lucide-react";
import { Link } from "@/i18n/navigation";
import type { PathStepContent, StudyPathLabels } from "@/components/study-path/path-step-types";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const inAppIcons = {
  theory: BookOpen,
  practice: Target,
  mock: Shuffle,
  exam: ClipboardCheck,
} as const;

type AnimatedStudyPathProps = {
  steps: PathStepContent[];
  overviewStepIds: string[];
  labels: StudyPathLabels;
  videos: { id: string; url: string }[];
};

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin: "0px 0px -8% 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, visible };
}

function Reveal({
  children,
  className,
  delay = 0,
  from = "bottom",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  from?: "left" | "right" | "bottom" | "top";
}) {
  const { ref, visible } = useInView();

  return (
    <div
      ref={ref}
      className={cn(
        "max-w-full transition-all duration-700 ease-out motion-reduce:transition-none",
        visible
          ? "translate-x-0 translate-y-0 opacity-100"
          : from === "left"
            ? "-translate-x-6 opacity-0 motion-reduce:translate-x-0 motion-reduce:opacity-100"
            : from === "right"
              ? "translate-x-6 opacity-0 motion-reduce:translate-x-0 motion-reduce:opacity-100"
              : from === "top"
                ? "-translate-y-8 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100"
                : "translate-y-8 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100",
        className
      )}
      style={{ transitionDelay: visible ? `${delay}ms` : "0ms" }}
    >
      {children}
    </div>
  );
}

function StepCard({
  step,
  side,
  labels,
}: {
  step: PathStepContent;
  side: "left" | "right";
  labels: StudyPathLabels;
}) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-pink-300/70 bg-rose-50/95 p-5 shadow-sm transition-shadow duration-300 hover:shadow-md hover:shadow-pink-200/30 sm:p-6",
        side === "left" ? "md:mr-4" : "md:ml-4"
      )}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <h3 className="font-heading text-lg font-bold text-pink-950 sm:text-xl">
          {step.title}
        </h3>
        <span className="shrink-0 rounded-full border border-pink-300/60 bg-pink-100/80 px-3 py-1 text-xs font-semibold text-pink-900">
          {labels.costLabel}: {step.cost}
        </span>
      </div>
      <p className="mt-2 text-sm leading-relaxed text-pink-950/80 sm:text-base">
        {step.summary}
      </p>
      <ul className="mt-4 space-y-2">
        {step.details.map((item) => (
          <li
            key={item}
            className="flex gap-2 text-sm leading-relaxed text-pink-900/85"
          >
            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-pink-500" />
            {item}
          </li>
        ))}
      </ul>
      {step.inAppLinks && step.inAppLinks.length > 0 && (
        <div className="mt-5 rounded-xl border border-pink-300/50 bg-pink-100/50 p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-pink-800">
            {labels.inAppLabel}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {step.inAppLinks.map((link) => {
              const Icon = inAppIcons[link.key];
              return (
                <Button
                  key={link.key}
                  size="sm"
                  className="bg-pink-600 text-white hover:bg-pink-700"
                  render={<Link href={link.href} />}
                >
                  <Icon data-icon="inline-start" className="size-3.5" />
                  {link.label}
                </Button>
              );
            })}
          </div>
        </div>
      )}
      {step.externalUrl && step.linkLabel && (
        <a
          href={step.externalUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-pink-700 underline-offset-4 hover:text-pink-900 hover:underline"
        >
          {step.linkLabel}
          <ExternalLink className="size-3.5" aria-hidden />
        </a>
      )}
    </div>
  );
}

export function AnimatedStudyPath({
  steps,
  overviewStepIds,
  labels,
  videos,
}: AnimatedStudyPathProps) {
  return (
    <div className="space-y-12">
      <Reveal from="top">
        <div className="rounded-2xl border border-pink-300/60 bg-gradient-to-br from-pink-100/80 to-rose-50 p-5 sm:p-6">
          <p className="text-sm font-medium text-pink-800">{labels.overviewLabel}</p>
          <p className="mt-2 text-sm leading-relaxed text-pink-950/85 sm:text-base">
            {labels.overview}
          </p>
          <p className="mt-2 text-xs text-pink-800/75 sm:text-sm">{labels.costNote}</p>
          <ol className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {overviewStepIds.map((id, i) => (
              <Reveal key={id} from={i % 2 === 0 ? "left" : "right"} delay={i * 60}>
                <li className="flex items-center gap-2 rounded-lg bg-white/70 px-3 py-2 text-sm text-pink-900">
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-pink-600 text-xs font-bold text-white">
                    {steps.find((s) => s.id === id)?.number ?? i + 1}
                  </span>
                  <span className="font-medium">{labels.shortTitles[id]}</span>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </Reveal>

      <div className="relative mx-auto max-w-4xl">
        <span
          className="absolute left-1/2 top-0 hidden h-full w-0.5 -translate-x-1/2 bg-gradient-to-b from-pink-300 via-pink-400 to-pink-300 md:block"
          aria-hidden
        />

        <ol className="relative list-none space-y-12 md:space-y-16">
          {steps.map((step, index) => {
            const side = index % 2 === 0 ? "left" : "right";
            const from = side === "left" ? "left" : "right";

            return (
              <li key={step.id} className="relative">
                <Reveal from={from} delay={index * 80}>
                  <div className="relative flex flex-col items-center gap-4 md:grid md:grid-cols-[1fr_auto_1fr] md:items-center md:gap-6">
                    <div
                      className={cn(
                        "w-full md:w-auto",
                        side === "left"
                          ? "md:col-start-1 md:row-start-1 md:justify-self-end"
                          : "md:col-start-3 md:row-start-1 md:justify-self-start md:order-3"
                      )}
                    >
                      <StepCard step={step} side={side} labels={labels} />
                    </div>

                    <div className="relative z-10 flex shrink-0 md:col-start-2 md:row-start-1">
                      <span
                        className={cn(
                          "flex size-12 items-center justify-center rounded-full sm:size-14",
                          "bg-gradient-to-br from-pink-500 to-rose-600 text-base font-bold text-white",
                          "shadow-lg shadow-pink-400/40 ring-4 ring-rose-50",
                          "motion-safe:animate-[path-pulse_2.5s_ease-in-out_infinite]"
                        )}
                        style={{ animationDelay: `${index * 200}ms` }}
                      >
                        {step.number}
                      </span>
                    </div>

                    <div
                      className={cn(
                        "hidden md:block",
                        side === "left" ? "md:col-start-3" : "md:col-start-1"
                      )}
                      aria-hidden
                    />
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>

      <Reveal from="bottom" delay={200}>
        <section className="rounded-2xl border border-pink-300/60 bg-rose-50/90 p-5 sm:p-6">
          <h3 className="font-heading text-lg font-bold text-pink-950">
            {labels.videosTitle}
          </h3>
          <p className="mt-1 text-sm text-pink-900/75">{labels.videosHint}</p>
          <ul className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            {videos.map((video, i) => (
              <Reveal key={video.id} from={i === 0 ? "left" : "right"} delay={i * 100}>
                <li>
                  <a
                    href={video.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center rounded-xl border border-pink-300/70 bg-white px-4 py-2.5 text-sm font-medium text-pink-800 transition-all hover:border-pink-400 hover:bg-pink-50 hover:shadow-sm"
                  >
                    {labels.videoLabels[video.id]} →
                  </a>
                </li>
              </Reveal>
            ))}
          </ul>
        </section>
      </Reveal>

      <footer className="mt-8 border-t border-pink-200/80 pb-4 pt-6">
        <p className="text-center text-xs leading-relaxed text-pink-800/70 sm:text-sm">
          {labels.footerNote}
        </p>
      </footer>
    </div>
  );
}
