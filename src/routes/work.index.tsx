import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ProjectFilters, ProjectList } from "@/components/ProjectList";
import { filterProjects, projects, type Filter } from "@/data/projects";
import { useT } from "@/lib/useT";

export const Route = createFileRoute("/work/")({
  head: () => ({
    meta: [
      { title: "All work — Olzhas Koishybek" },
      {
        name: "description",
        content:
          "Every project by Olzhas Koishybek — AI tools, MCP servers, offline-first apps and GIS work built in Kazakhstan.",
      },
      { property: "og:title", content: "All work — Olzhas Koishybek" },
      {
        property: "og:description",
        content: "AI tools, MCP servers, offline-first apps and GIS work.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: WorkIndex,
});

function WorkIndex() {
  const { t } = useT();
  const [filter, setFilter] = useState<Filter>("all");
  const list = filterProjects(projects, filter);

  return (
    <>
      <SiteHeader current="work" />
      <main className="wrap pt-[calc(var(--header-h)+10svh)]">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="text-[clamp(40px,4.4vw,72px)] leading-none tracking-[-0.035em]">
              {t.work.all}
              <sup className="ml-2 align-super text-[15px] tracking-normal text-ink-2 tabular-nums">
                {list.length}
              </sup>
            </h1>
            <p className="mt-5 max-w-[460px] text-[15px] leading-[1.55] text-ink-2">
              {t.work.lede}
            </p>
          </div>
          <ProjectFilters value={filter} onChange={setFilter} />
        </div>
        <div className="mt-12">
          <ProjectList key={filter} list={list} />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
