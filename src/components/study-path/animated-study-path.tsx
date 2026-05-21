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
import { studyPathThemes, type StudyPathVariant } from "@/lib/study-path-themes";
import { cn } from "@/lib/utils";

const inAppIcons = {
  theory: BookOpen,
  practice: Target,
  mock: Shuffle,
  exam: ClipboardCheck,
} as const;

type AnimatedStudyPathProps = {
  variant: StudyPathVariant;
  steps: PathStepContent[];
  overviewStepIds: string[];
  labels: StudyPathLabels;
  videos?: { id: string; url: string }[];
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
  theme,
}: {
  step: PathStepContent;
  side: "left" | "right";
  labels: StudyPathLabels;
  theme: (typeof studyPathThemes)["b"];
}) {
  return (
    <div
      className={cn(theme.card, side === "left" ? "md:mr-4" : "md:ml-4")}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <h3 className={theme.title}>{step.title}</h3>
        <span className={theme.costBadge}>
          {labels.costLabel}: {step.cost}
        </span>
      </div>
      <p className={theme.summary}>{step.summary}</p>
      <ul className="mt-4 space-y-2">
        {step.details.map((item) => (
          <li key={item} className={theme.bullet}>
            <span className={theme.bulletDot} />
            {item}
          </li>
        ))}
      </ul>
      {step.inAppLinks && step.inAppLinks.length > 0 && (
        <div className={theme.inAppBox}>
          <p className={theme.inAppLabel}>{labels.inAppLabel}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {step.inAppLinks.map((link) => {
              const Icon = inAppIcons[link.key];
              return (
                <Button
                  key={link.key}
                  size="sm"
                  className={theme.inAppButton}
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
          className={theme.externalLink}
        >
          {step.linkLabel}
          <ExternalLink className="size-3.5" aria-hidden />
        </a>
      )}
    </div>
  );
}

export function AnimatedStudyPath({
  variant,
  steps,
  overviewStepIds,
  labels,
  videos = [],
}: AnimatedStudyPathProps) {
  const theme = studyPathThemes[variant];

  return (
    <div className="space-y-12">
      <Reveal from="top">
        <div className={theme.overviewBox}>
          <p className={theme.overviewLabel}>{labels.overviewLabel}</p>
          <p className={theme.overviewText}>{labels.overview}</p>
          <p className={theme.overviewCostNote}>{labels.costNote}</p>
          <ol className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {overviewStepIds.map((id, i) => (
              <Reveal key={id} from={i % 2 === 0 ? "left" : "right"} delay={i * 60}>
                <li className={theme.overviewItem}>
                  <span className={theme.overviewNumber}>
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
        <span className={theme.timeline} aria-hidden />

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
                      <StepCard
                        step={step}
                        side={side}
                        labels={labels}
                        theme={theme}
                      />
                    </div>

                    <div className="relative z-10 flex shrink-0 md:col-start-2 md:row-start-1">
                      <span
                        className={theme.stepNumber}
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

      {videos.length > 0 && (
        <Reveal from="bottom" delay={200}>
          <section className={theme.videosBox}>
            <h3 className={theme.videosTitle}>{labels.videosTitle}</h3>
            <p className={theme.videosHint}>{labels.videosHint}</p>
            <ul className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              {videos.map((video, i) => (
                <Reveal key={video.id} from={i === 0 ? "left" : "right"} delay={i * 100}>
                  <li>
                    <a
                      href={video.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={theme.videoLink}
                    >
                      {labels.videoLabels[video.id]} →
                    </a>
                  </li>
                </Reveal>
              ))}
            </ul>
          </section>
        </Reveal>
      )}

      <footer className={theme.footer}>
        <p className={theme.footerText}>{labels.footerNote}</p>
      </footer>
    </div>
  );
}
