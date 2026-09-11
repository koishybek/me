import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { motion } from "motion/react";
import { Nav } from "@/components/Nav";
import { Grain } from "@/components/Grain";
import { SiteFooter } from "@/components/SiteFooter";
import { ProjectShot } from "@/components/ProjectShot";
import { projects, getProject, oneLinerFor as line, displayHost } from "@/data/projects";
import { SITE_URL } from "@/data/site";
import { caseBodies } from "@/data/case-bodies";
import { Reveal, Item, revealChild } from "@/components/motion-primitives";
import { useT } from "@/lib/useT";

export const Route = createFileRoute("/work/$slug")({
  loader: ({ params }) => {
    const project = getProject(params.slug);
    if (!project) throw notFound();
    return project;
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [] };
    const image = `${SITE_URL}${loaderData.imageUrl ?? "/og.jpg"}`;
    return {
      meta: [
        { title: `${loaderData.name} — Olzhas Koishybek` },
        { name: "description", content: loaderData.oneLiner },
        { property: "og:title", content: `${loaderData.name} — Olzhas Koishybek` },
        { property: "og:description", content: loaderData.oneLiner },
        { property: "og:type", content: "article" },
        { property: "og:image", content: image },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:image", content: image },
      ],
      links: [{ rel: "canonical", href: `${SITE_URL}/work/${loaderData.slug}` }],
    };
  },
  component: WorkDetail,
});

function WorkDetail() {
  const project = Route.useLoaderData();
  const { t, locale } = useT();
  const body = caseBodies[project.slug]?.[locale];
  // Employment entries are not part of the browsable sequence, and the ends wrap.
  const ring = projects.filter((p) => p.category !== "employment");
  const at = ring.findIndex((p) => p.slug === project.slug);
  const prev = at === -1 ? undefined : ring[(at - 1 + ring.length) % ring.length];
  const next = at === -1 ? undefined : ring[(at + 1) % ring.length];

  return (
    <>
      <Grain />
      <Nav />
      <main className="container-page py-12">
        <Link to="/work" className="link-underline text-[16px]">
          {t.work.backToWork}
        </Link>

        <Reveal className="mt-8">
          <Item variants={revealChild}>
            <h1 className="text-[34px] font-semibold leading-[1.1] tracking-[-0.02em] md:text-[48px]">
              {project.name}
            </h1>
          </Item>
          <Item variants={revealChild}>
            <p className="mt-3 max-w-[720px] text-[18px] text-ink-soft">{line(project, locale)}</p>
          </Item>

          <motion.div
            layoutId={`shot-${project.slug}`}
            className="relative mt-8 aspect-[16/9] overflow-hidden rounded-[var(--radius-card)] border border-hairline"
          >
            {project.url ? (
              // The screenshot is the most obvious thing to click, so make it the
              // link, and put the address on it so it reads as one.
              <a
                href={project.url}
                target="_blank"
                rel="noreferrer"
                className="group block h-full w-full"
                aria-label={`${t.work.openLive}: ${displayHost(project.url)}`}
              >
                <ProjectShot project={project} eager />
                <span className="url-chip absolute bottom-4 left-4 group-hover:text-accent-ink">
                  {displayHost(project.url)}
                  <span aria-hidden>↗</span>
                </span>
              </a>
            ) : (
              <ProjectShot project={project} eager />
            )}
          </motion.div>

          {(project.url || project.repo) && (
            <Item variants={revealChild}>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                {project.url && (
                  <a
                    className="btn-filled btn-filled-lg"
                    href={project.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {t.work.openLive}
                    <span aria-hidden>↗</span>
                  </a>
                )}
                {project.repo && (
                  <a className="btn-outline" href={project.repo} target="_blank" rel="noreferrer">
                    {t.work.viewCode}
                    <span aria-hidden>↗</span>
                  </a>
                )}
              </div>
            </Item>
          )}

          {project.gallery?.length ? (
            <div className="mt-6 flex flex-col gap-6">
              {project.gallery.slice(0, 3).map((src) => (
                <img
                  key={src}
                  src={src}
                  alt=""
                  loading="lazy"
                  className="w-full max-w-[360px] rounded-[var(--radius-card)] border border-hairline"
                />
              ))}
            </div>
          ) : null}

          <div className="mt-10 grid gap-8 md:grid-cols-[0.4fr_0.6fr]">
            <Item variants={revealChild} className="text-[16px]">
              <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2">
                <dt className="text-ink-soft">{t.work.builtWith}</dt>
                <dd>{project.stack.join(", ")}</dd>
                <dt className="text-ink-soft">{t.work.year}</dt>
                <dd>{project.year}</dd>
                <dt className="text-ink-soft">{t.work.status}</dt>
                <dd>{t.status[project.status]}</dd>
              </dl>
              {project.metric && <p className="mt-4 text-[16px] text-ink-soft">{project.metric}</p>}
            </Item>

            <Item variants={revealChild} className="space-y-4 text-[17px]">
              {body?.length ? (
                body.map((p) => <p key={p}>{p}</p>)
              ) : (
                <p className="text-ink-soft">{t.work.soon}</p>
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
