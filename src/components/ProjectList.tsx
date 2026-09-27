import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { useRef, useState, type CSSProperties } from "react";
import { ArrowUpRight } from "@/components/icons";
import { useFinePointer } from "@/components/motion-primitives";
import { headSrc } from "@/data/heads";
import { FILTERS, oneLinerFor, type Filter, type Project } from "@/data/projects";
import { chapterFor } from "@/data/timeline";
import { useT } from "@/lib/useT";

/** All / Commercial / Products / Hackathons — the choice sits in a pill. */
export function ProjectFilters({
  value,
  onChange,
}: {
  value: Filter;
  onChange: (f: Filter) => void;
}) {
  const { t } = useT();
  return (
    <div role="group" className="-ml-3 flex flex-wrap items-center gap-0.5 md:ml-0">
      {FILTERS.map((f) => (
        <button
          key={f}
          type="button"
          aria-pressed={value === f}
          onClick={() => onChange(f)}
          className={`rounded-full border px-3 py-1 text-[13px] font-medium transition-colors ${
            value === f ? "border-ink" : "border-transparent text-ink-2 hover:text-ink"
          }`}
        >
          {t.work.filters[f]}
        </button>
      ))}
    </div>
  );
}

/**
 * Projects as a quiet numbered list. On a desktop pointer the screenshot of
 * the row under the cursor floats next to it; a project without one shows the
 * head from the chapter it belongs to.
 */
export function ProjectList({ list }: { list: Project[] }) {
  const { locale } = useT();
  const fine = useFinePointer();
  const [hovered, setHovered] = useState<Project | null>(null);
  const preloaded = useRef(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 350, damping: 32, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 350, damping: 32, mass: 0.5 });

  // Fetch every screenshot the first time the pointer comes near the list, so
  // the preview is never an empty box.
  const warm = () => {
    if (preloaded.current) return;
    preloaded.current = true;
    for (const p of list) {
      if (p.imageUrl) new Image().src = p.imageUrl;
    }
  };

  return (
    <div
      onPointerEnter={fine ? warm : undefined}
      onPointerMove={(e) => {
        x.set(e.clientX);
        y.set(e.clientY);
      }}
      onPointerLeave={() => setHovered(null)}
    >
      <ul className="work-list border-b border-line">
        {list.map((p, i) => (
          <li
            key={p.slug}
            className="work-row row-in border-t border-line"
            style={{ "--r": i } as CSSProperties}
          >
            <Link
              to="/work/$slug"
              params={{ slug: p.slug }}
              onPointerEnter={() => setHovered(p)}
              className="group grid grid-cols-[34px_minmax(0,1fr)_auto] items-baseline gap-x-4 py-5 md:grid-cols-[56px_minmax(180px,1fr)_minmax(0,1.9fr)_auto] md:gap-x-8 md:py-[26px] lg:grid-cols-[56px_minmax(200px,1fr)_minmax(0,1.9fr)_minmax(0,0.8fr)_auto]"
            >
              <span className="text-[13px] text-ink-2 tabular-nums">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="min-w-0">
                <span className="block text-[20px] leading-[1.2] tracking-[-0.015em] transition-transform duration-500 ease-[var(--ease-out)] md:text-[24px] md:group-hover:translate-x-1.5">
                  {p.name}
                </span>
                <span className="mt-1.5 block text-[14px] leading-[1.45] text-ink-2 md:hidden">
                  {oneLinerFor(p, locale)}
                </span>
              </span>
              <span className="hidden text-[15px] leading-[1.5] text-ink-2 md:line-clamp-2">
                {oneLinerFor(p, locale)}
              </span>
              <span className="hidden text-[13px] text-ink-2 lg:block">
                {p.stack.slice(0, 3).join(" · ")}
              </span>
              <span className="flex items-center gap-3 text-[13px] text-ink-2 tabular-nums">
                {p.year}
                <ArrowUpRight
                  size={15}
                  className="text-ink opacity-0 transition-all duration-300 group-hover:opacity-100 max-md:hidden"
                />
              </span>
            </Link>
          </li>
        ))}
      </ul>

      {fine && <Preview project={hovered} x={sx} y={sy} />}
    </div>
  );
}

function Preview({
  project,
  x,
  y,
}: {
  project: Project | null;
  x: ReturnType<typeof useSpring>;
  y: ReturnType<typeof useSpring>;
}) {
  const chapter = project ? chapterFor(project.slug) : undefined;
  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed top-0 left-0 z-40 max-md:hidden"
      style={{ x, y }}
    >
      <AnimatePresence>
        {project && (
          <motion.div
            key="frame"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative ml-6 h-[210px] w-[336px] -translate-y-1/2 overflow-hidden rounded-[12px] bg-chip shadow-[0_24px_60px_-18px_rgba(0,0,0,0.35)]"
          >
            <AnimatePresence initial={false}>
              <motion.div
                key={project.slug}
                className="absolute inset-0"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                {project.imageUrl ? (
                  <img
                    src={project.imageUrl}
                    alt=""
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-1">
                    <img
                      src={headSrc(chapter?.head ?? "neutral", "sm")}
                      alt=""
                      className="h-[128px] w-[125px] object-contain"
                    />
                    <span className="text-[13px] font-medium">{project.name}</span>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
