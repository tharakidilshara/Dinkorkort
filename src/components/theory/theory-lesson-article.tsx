import type { TheoryBlock, TheoryLesson } from "@/content/taxi/types";
import { TheoryFigure, TheoryFigureGrid } from "@/components/theory/theory-figure";
import { cn } from "@/lib/utils";

function renderBlock(block: TheoryBlock, index: number) {
  switch (block.type) {
    case "heading":
      return (
        <h3
          key={index}
          className="mt-6 font-heading text-base font-semibold text-amber-950 first:mt-0"
        >
          {block.text}
        </h3>
      );
    case "paragraph":
      return (
        <p
          key={index}
          className="mt-3 text-[15px] leading-[1.75] text-amber-950/90 sm:text-base"
        >
          {block.text}
        </p>
      );
    case "list":
      return (
        <ul
          key={index}
          className="mt-4 space-y-2 text-[15px] leading-relaxed text-amber-950/90 sm:text-base"
        >
          {block.items.map((item) => (
            <li key={item} className="flex gap-3">
              <span
                className="mt-2 size-1.5 shrink-0 rounded-full bg-amber-500"
                aria-hidden
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );
    case "image":
      return <TheoryFigure key={index} image={block.image} />;
    case "imageGrid":
      return <TheoryFigureGrid key={index} images={block.images} />;
    case "table":
      return (
        <div
          key={index}
          className="mt-5 overflow-x-auto rounded-xl border border-amber-200/80 shadow-sm"
        >
          <table className="w-full min-w-[280px] text-left text-sm">
            <thead>
              <tr className="border-b border-amber-200 bg-amber-100/80">
                {block.headers.map((h) => (
                  <th key={h} className="px-4 py-3 font-semibold text-amber-950">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, rowIndex) => (
                <tr
                  key={rowIndex}
                  className="border-b border-amber-100/80 bg-white/80 last:border-0 even:bg-amber-50/40"
                >
                  {row.map((cell, cellIndex) => (
                    <td
                      key={cellIndex}
                      className="px-4 py-3 align-top leading-relaxed text-amber-950/90"
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    default:
      return null;
  }
}

type TheoryLessonArticleProps = {
  lessons: TheoryLesson[];
  tocTitle: string;
  tocHint: string;
};

export function TheoryLessonArticle({
  lessons,
  tocTitle,
  tocHint,
}: TheoryLessonArticleProps) {
  return (
    <div className="mx-auto max-w-3xl">
      <nav
        aria-label={tocTitle}
        className="rounded-2xl border border-amber-200/90 bg-gradient-to-br from-amber-50 to-yellow-50/80 p-5 sm:p-6"
      >
        <p className="font-heading text-sm font-bold text-amber-950">{tocTitle}</p>
        <p className="mt-1 text-sm text-amber-900/70">{tocHint}</p>
        <ol className="mt-4 grid gap-2 sm:grid-cols-2">
          {lessons.map((lesson, index) => (
            <li key={lesson.id}>
              <a
                href={`#${lesson.id}`}
                className="group flex items-start gap-2 rounded-lg px-2 py-1.5 text-sm text-amber-950 transition-colors hover:bg-white/70"
              >
                <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-amber-600/90 text-xs font-bold text-white">
                  {index + 1}
                </span>
                <span className="font-medium leading-snug group-hover:text-amber-900">
                  {lesson.title}
                </span>
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <article className="mt-6 rounded-2xl border border-amber-200/90 bg-white px-6 py-8 shadow-sm sm:px-10 sm:py-10">
        {lessons.map((lesson, index) => (
          <section
            key={lesson.id}
            id={lesson.id}
            className={cn(
              "scroll-mt-28",
              index > 0 && "mt-14 border-t border-amber-100 pt-14"
            )}
          >
            <div className="flex items-start gap-4">
              <span
                className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500 to-yellow-600 text-sm font-bold text-white shadow-md shadow-amber-300/40"
                aria-hidden
              >
                {index + 1}
              </span>
              <h2 className="font-heading text-xl font-bold leading-tight text-amber-950 sm:text-2xl">
                {lesson.title}
              </h2>
            </div>
            <div className="mt-6 sm:ml-14">{lesson.blocks.map(renderBlock)}</div>
          </section>
        ))}
      </article>
    </div>
  );
}
