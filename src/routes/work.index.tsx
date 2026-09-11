import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Nav } from "@/components/Nav";
import { Grain } from "@/components/Grain";
import { SiteFooter } from "@/components/SiteFooter";
import { projects, type Project } from "@/data/projects";
import { Reveal, Item, revealChild } from "@/components/motion-primitives";

const filters = [
  { label: "All", value: "all" },
  { label: "Commercial", value: "commercial" },
  { label: "Products", value: "product" },
  { label: "Hackathons", value: "hackathon" },
] as const;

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
  const [filter, setFilter] = useState<(typeof filters)[number]["value"]>("all");
  const list: Project[] =
    filter === "all" ? projects : projects.filter((p) => p.category === filter);

  return (
    <>
      <Grain />
      <Nav />
      <main className="container-page py-16">
        <Reveal>
          <Item variants={revealChild}>
            <h1 className="section-title">All work</h1>
          </Item>

          <Item variants={revealChild}>
            <div className="mt-6 flex flex-wrap gap-6 text-[16px]">
              {filters.map((f) => (
                <button
                  key={f.value}
                  type="button"
                  onClick={() => setFilter(f.value)}
                  className={
                    filter === f.value
                      ? "underline decoration-1 underline-offset-[3px]"
                      : "text-ink-soft transition-colors hover:text-accent"
                  }
                >
                  {f.label}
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
                  <span className="text-[16px] text-ink-soft md:flex-1">{p.oneLiner}</span>
                  <span className="text-[14px] uppercase tracking-[0.08em] text-ink-soft">
                    {p.year} · {p.status}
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
