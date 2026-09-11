import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { motion } from "motion/react";
import { Nav } from "@/components/Nav";
import { Grain } from "@/components/Grain";
import { SiteFooter } from "@/components/SiteFooter";
import { ProjectShot } from "@/components/ProjectShot";
import { projects, getProject } from "@/data/projects";
import { Reveal, Item, revealChild } from "@/components/motion-primitives";

export const Route = createFileRoute("/work/$slug")({
  loader: ({ params }) => {
    const project = getProject(params.slug);
    if (!project) throw notFound();
    return project;
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.name} — Olzhas Koishybek` },
          { name: "description", content: loaderData.oneLiner },
          { property: "og:title", content: `${loaderData.name} — Olzhas Koishybek` },
          { property: "og:description", content: loaderData.oneLiner },
          { property: "og:type", content: "article" },
          { name: "twitter:card", content: "summary_large_image" },
        ]
      : [],
  }),
  component: WorkDetail,
});

function WorkDetail() {
  const project = Route.useLoaderData();
  const { locale } = Route.useRouteContext();
  const body = project.body?.[locale];
  const index = projects.findIndex((p) => p.slug === project.slug);
  const prev = projects[index - 1];
  const next = projects[index + 1];

  return (
    <>
      <Grain />
      <Nav />
      <main className="container-page py-12">
        <Link to="/work" className="link-underline text-[16px]">
          ← All work
        </Link>

        <Reveal className="mt-8">
          <Item variants={revealChild}>
            <h1 className="text-[34px] font-semibold leading-[1.1] tracking-[-0.02em] md:text-[48px]">
              {project.name}
            </h1>
          </Item>
          <Item variants={revealChild}>
            <p className="mt-3 max-w-[720px] text-[18px] text-ink-soft">{project.oneLiner}</p>
          </Item>

          <motion.div
            layoutId={`shot-${project.slug}`}
            className="mt-8 aspect-[16/9] overflow-hidden rounded-[var(--radius-card)] border border-hairline"
          >
            <ProjectShot project={project} eager />
          </motion.div>

          <div className="mt-10 grid gap-8 md:grid-cols-[0.4fr_0.6fr]">
            <Item variants={revealChild} className="text-[16px]">
              <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2">
                <dt className="text-ink-soft">Stack</dt>
                <dd>{project.stack.join(", ")}</dd>
                <dt className="text-ink-soft">Year</dt>
                <dd>{project.year}</dd>
                <dt className="text-ink-soft">Status</dt>
                <dd className="capitalize">{project.status}</dd>
              </dl>
              <div className="mt-4 flex flex-wrap gap-6">
                {project.url && (
                  <a className="link-underline" href={project.url} target="_blank" rel="noreferrer">
                    Visit →
                  </a>
                )}
                {project.repo && (
                  <a className="link-underline" href={project.repo} target="_blank" rel="noreferrer">
                    Repo →
                  </a>
                )}
              </div>
              {project.metric && (
                <p className="mt-4 text-[16px] text-ink-soft">{project.metric}</p>
              )}
            </Item>

            <Item variants={revealChild} className="space-y-4 text-[17px]">
              {body?.length ? (
                body.map((p) => <p key={p}>{p}</p>)
              ) : (
                <p className="text-ink-soft">
                  {locale === "ru" ? "Разбор скоро будет." : "Case study coming soon."}
                </p>
              )}
            </Item>
          </div>
        </Reveal>

        <div className="hairline-b mt-16" />
        <div className="mt-6 flex justify-between text-[16px]">
          {prev ? (
            <Link to="/work/$slug" params={{ slug: prev.slug }} className="link-underline">
              ← {prev.name}
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link to="/work/$slug" params={{ slug: next.slug }} className="link-underline">
              {next.name} →
            </Link>
          ) : (
            <span />
          )}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
