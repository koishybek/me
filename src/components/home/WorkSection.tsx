import { useState, type RefObject } from "react";
import { ProjectFilters, ProjectList } from "@/components/ProjectList";
import { filterProjects, projects, type Filter } from "@/data/projects";
import { useT } from "@/lib/useT";

export function WorkSection({ sectionRef }: { sectionRef: RefObject<HTMLElement | null> }) {
  const { t } = useT();
  const [filter, setFilter] = useState<Filter>("all");
  const list = filterProjects(projects, filter);

  return (
    <section id="work" ref={sectionRef} className="wrap pt-[calc(var(--header-h)+7svh)] pb-16">
      <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="text-[clamp(36px,3.8vw,60px)] leading-none tracking-[-0.035em]">
            {t.work.title}
            <sup className="ml-2 align-super text-[14px] tracking-normal text-ink-2 tabular-nums">
              {list.length}
            </sup>
          </h2>
          <p className="mt-5 max-w-[440px] text-[15px] leading-[1.55] text-ink-2">{t.work.lede}</p>
        </div>
        <ProjectFilters value={filter} onChange={setFilter} />
      </div>

      <div className="mt-12">
        <ProjectList key={filter} list={list} />
      </div>
    </section>
  );
}
