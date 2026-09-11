import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { projects, featuredSlugs, oneLinerFor, displayHost, type Project } from "@/data/projects";
import { ProjectShot } from "@/components/ProjectShot";
import { Reveal, Item, revealChild, EASE } from "@/components/motion-primitives";
import { useT } from "@/lib/useT";

export function SelectedWork() {
  const { t, locale } = useT();
  const line = (p: Project) => oneLinerFor(p, locale);
  const featured = featuredSlugs
    .map((slug) => projects.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <section id="work" className="bg-paper-deep py-20 md:py-24">
      <Reveal className="container-page">
        <Item variants={revealChild}>
          <h2 className="section-title">{t.work.selected}</h2>
        </Item>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((p) => (
            <Item key={p.slug} variants={revealChild}>
              <motion.div
                whileHover={{ y: -3 }}
                transition={{ duration: 0.35, ease: EASE }}
                className="h-full"
              >
                <Link
                  to="/work/$slug"
                  params={{ slug: p.slug }}
                  className="group block h-full rounded-[var(--radius-card)] border border-hairline bg-paper p-4"
                >
                  <motion.div
                    layoutId={`shot-${p.slug}`}
                    className="aspect-[16/10] overflow-hidden rounded-[12px]"
                  >
                    <motion.div
                      className="h-full w-full"
                      whileHover={{ scale: 1.03 }}
                      transition={{ duration: 0.35, ease: EASE }}
                    >
                      <ProjectShot project={p} />
                    </motion.div>
                  </motion.div>
                  <h3 className="mt-4 text-[22px] font-semibold">{p.name}</h3>
                  <p className="mt-1 text-[16px] text-ink-soft">{line(p)}</p>
                  <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-[14px] text-ink-soft">
                    {p.stack.map((s) => (
                      <span key={s}>{s}</span>
                    ))}
                  </div>
                  {p.url && (
                    <p className="mt-3 text-[14px] font-medium text-accent-ink">
                      {displayHost(p.url)} <span aria-hidden>↗</span>
                    </p>
                  )}
                </Link>
              </motion.div>
            </Item>
          ))}
        </div>

        <Item variants={revealChild}>
          <Link to="/work" className="link-underline mt-8 inline-block text-accent-ink">
            {t.work.allProjects}
          </Link>
        </Item>
      </Reveal>
    </section>
  );
}
