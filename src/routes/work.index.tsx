import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Nav } from "@/components/Nav";
import { Grain } from "@/components/Grain";
import { SiteFooter } from "@/components/SiteFooter";
import { projects, oneLinerFor, type Project } from "@/data/projects";
import { Reveal, Item, revealChild } from "@/components/motion-primitives";
import { useT } from "@/lib/useT";

const filterValues = ["all", "commercial", "product", "hackathon"] as const;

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
  const { t, locale } = useT();
  const line = (p: Project) => oneLinerFor(p, locale);
  const [filter, setFilter] = useState<(typeof filterValues)[number]>("all");
  const list: Project[] =
    filter === "all" ? projects : projects.filter((p) => p.category === filter);

  return (
    <>
      <Grain />
      <Nav />
      <main className="container-page py-16">
        <Reveal>
          <Item variants={revealChild}>
            <h1 className="section-title">{t.work.all}</h1>
          </Item>

          <Item variants={revealChild}>
            <div className="mt-6 flex flex-wrap gap-6 text-[16px]">
              {filterValues.map((value) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setFilter(value)}
                  className={
                    filter === value
                      ? "underline decoration-1 underline-offset-[3px]"
                      : "text-ink-soft transition-colors hover:text-accent-ink"
                  }
                >
                  {t.work.filters[value]}
                </button>
              ))}
            </div>
          </Item>

          <div className="mt-8">
            {list.map((p) => (
              <Item key={p.slug} variants={revealChild}>
                <Link
                  to="/work/$slug"
                  params={{ slug: p.slug }}
                  className="hairline-b flex flex-col gap-1 px-2 py-5 transition-colors duration-300 hover:bg-paper-deep md:flex-row md:items-baseline md:justify-between md:gap-8"
                >
                  <span className="text-[18px] font-semibold">{p.name}</span>
                  <span className="text-[16px] text-ink-soft md:flex-1">{line(p)}</span>
                  <span className="text-[14px] uppercase tracking-[0.08em] text-ink-soft">
                    {p.year} · {t.status[p.status]}
                  </span>
                </Link>
              </Item>
            ))}
          </div>
        </Reveal>
      </main>
      <SiteFooter />
    </>
  );
}
