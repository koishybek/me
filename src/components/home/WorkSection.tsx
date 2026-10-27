import { Link } from "@tanstack/react-router";
import { useState, type RefObject } from "react";
import { ArrowDown, ArrowUpRight } from "@/components/icons";
import { ProjectFilters, ProjectList } from "@/components/ProjectList";
import { ProjectShot } from "@/components/ProjectShot";
import {
  featuredProjects,
  filterProjects,
  moreProjects,
  oneLinerFor,
  type Filter,
  type Project,
} from "@/data/projects";
import { useT } from "@/lib/useT";

/** Rows of "More projects" shown before the list is opened. */
const PREVIEW_ROWS = 6;

export function WorkSection({ sectionRef }: { sectionRef: RefObject<HTMLElement | null> }) {
  const { t } = useT();
  const [filter, setFilter] = useState<Filter>("all");
  const [expanded, setExpanded] = useState(false);
  const more = filterProjects(moreProjects, filter);
  const shown = expanded ? more : more.slice(0, PREVIEW_ROWS);

  return (
    <section id="work" ref={sectionRef} className="wrap pt-[calc(var(--header-h)+7svh)] pb-16">
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <h2 className="text-[clamp(36px,3.8vw,60px)] leading-none tracking-[-0.035em]">
          {t.work.title}
          <sup className="ml-2 align-super text-[14px] tracking-normal text-ink-2 tabular-nums">
            {featuredProjects.length + moreProjects.length}
          </sup>
        </h2>
        <p className="max-w-[440px] text-[15px] leading-[1.55] text-ink-2">{t.work.lede}</p>
      </div>

      <div className="mt-10 grid gap-x-5 gap-y-10 md:mt-12 md:grid-cols-2 md:gap-y-14">
        {featuredProjects.map((p, i) => (
          <FeaturedCard key={p.slug} project={p} index={i} wide={i === 0} />
        ))}
      </div>

      <div className="mt-24 flex flex-col gap-6 md:mt-28 md:flex-row md:items-end md:justify-between">
        <div>
          <h3 className="text-[clamp(26px,2.4vw,36px)] leading-none tracking-[-0.025em]">
            {t.work.more}
            <sup className="ml-2 align-super text-[13px] tracking-normal text-ink-2 tabular-nums">
              {more.length}
            </sup>
          </h3>
          <p className="mt-4 max-w-[440px] text-[15px] leading-[1.55] text-ink-2">
            {t.work.moreLede}
          </p>
        </div>
        <ProjectFilters
          value={filter}
          onChange={(f) => {
            setFilter(f);
            setExpanded(false);
          }}
        />
      </div>

      <div className="mt-8">
        <ProjectList key={`${filter}-${expanded}`} list={shown} />
      </div>

      {more.length > PREVIEW_ROWS && (
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
          className="chip-btn mt-6 h-11 w-full justify-center md:w-auto"
        >
          {expanded ? t.work.collapse : `${t.work.showAll} · ${more.length}`}
          <ArrowDown
            size={14}
            className={`transition-transform duration-300 ${expanded ? "rotate-180" : ""}`}
          />
        </button>
      )}
    </section>
  );
}

function FeaturedCard({
  project,
  index,
  wide,
}: {
  project: Project;
  index: number;
  wide: boolean;
}) {
  const { t, locale } = useT();
  return (
    <Link
      to="/work/$slug"
      params={{ slug: project.slug }}
      className={`group flex flex-col ${wide ? "md:col-span-2" : ""}`}
    >
      <div
        className={`relative overflow-hidden rounded-[18px] bg-chip ${
          wide ? "aspect-[16/10] md:aspect-[21/9]" : "aspect-[16/10]"
        }`}
      >
        <div className="h-full w-full transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.03]">
          <ProjectShot project={project} className="object-top" />
        </div>
        <span className="absolute top-3 left-3 rounded-full bg-white/90 px-2.5 py-1 text-[12px] font-medium tabular-nums backdrop-blur">
          {String(index + 1).padStart(2, "0")}
        </span>
        {project.status === "live" && (
          <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 text-[12px] font-medium backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-[#22a35a]" />
            {t.status.live}
          </span>
        )}
      </div>
      <div className="mt-4 flex items-start justify-between gap-4">
        <h3 className="text-[22px] leading-[1.15] tracking-[-0.015em] md:text-[26px]">
          {project.name}
        </h3>
        <ArrowUpRight
          size={18}
          className="mt-1.5 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      </div>
      <p className="mt-2 max-w-[620px] text-[15px] leading-[1.5] text-ink-2">
        {oneLinerFor(project, locale)}
      </p>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {project.stack.slice(0, 4).map((s) => (
          <span
            key={s}
            className="rounded-full border border-line px-2.5 py-0.5 text-[12px] text-ink-2"
          >
            {s}
          </span>
        ))}
      </div>
    </Link>
  );
}
