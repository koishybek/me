import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion, useSpring } from "motion/react";
import { useState } from "react";
import { projects, featuredSlugs, oneLinerFor, displayHost, type Project } from "@/data/projects";
import { ProjectShot } from "@/components/ProjectShot";
import { Reveal, Item, revealChild, useFinePointer } from "@/components/motion-primitives";
import { useT } from "@/lib/useT";

const order: Record<Project["status"], number> = {
  live: 0,
  prototype: 1,
  private: 2,
  archived: 3,
};

export function MoreProjects() {
  const { t, locale } = useT();
  const line = (p: Project) => oneLinerFor(p, locale);
  const fine = useFinePointer();
  const [hovered, setHovered] = useState<Project | null>(null);
  const x = useSpring(0, { stiffness: 300, damping: 30 });
  const y = useSpring(0, { stiffness: 300, damping: 30 });

  const list = projects
    .filter((p) => !featuredSlugs.includes(p.slug as (typeof featuredSlugs)[number]))
    .filter((p) => p.category !== "employment")
    .sort((a, b) => order[a.status] - order[b.status]);

  const onMove = (e: React.MouseEvent) => {
    if (!fine) return;
    const flip = e.clientX > window.innerWidth - 320;
    x.set(flip ? e.clientX - 276 : e.clientX + 16);
    y.set(e.clientY + 16);
  };

  return (
    <section className="container-page py-20 md:py-24">
      <Reveal>
        <Item variants={revealChild}>
          <h2 className="section-title">{t.work.more}</h2>
        </Item>

        <div className="mt-8 grid md:grid-cols-2 lg:grid-cols-3">
          {list.map((p) => (
            <Item key={p.slug} variants={revealChild} className="lg:[&:not(:nth-child(3n))]:pr-8">
              <Link
                to="/work/$slug"
                params={{ slug: p.slug }}
                className="hairline-b block px-2 py-5 transition-colors duration-300 hover:bg-paper-deep"
                onMouseEnter={() => fine && setHovered(p)}
                onMouseLeave={() => setHovered(null)}
                onMouseMove={onMove}
              >
                <h3 className="text-[17px] font-semibold">{p.name}</h3>
                <p className="mt-1 text-[16px] text-ink-soft">{line(p)}</p>
                <p className="mt-2 flex flex-wrap items-baseline gap-x-3 text-[14px]">
                  <span className="uppercase tracking-[0.08em] text-ink-soft">
                    {t.status[p.status]}
                  </span>
                  {p.url && (
                    <span className="font-medium text-accent-ink">
                      {displayHost(p.url)} <span aria-hidden>↗</span>
                    </span>
                  )}
                </p>
              </Link>
            </Item>
          ))}
        </div>
      </Reveal>

      {fine && (
        <AnimatePresence>
          {hovered && (
            <motion.div
              key={hovered.slug}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.18 }}
              style={{ x, y, top: 0, left: 0 }}
              className="pointer-events-none fixed z-50 h-[160px] w-[260px] overflow-hidden rounded-[12px] border border-hairline"
            >
              <div
                className="h-full w-full"
                style={{ boxShadow: "0 8px 24px rgba(42,40,37,0.12)" }}
              >
                <ProjectShot project={hovered} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </section>
  );
}
