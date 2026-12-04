import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ProjectShot } from "@/components/ProjectShot";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "@/components/icons";
import { projects, getProject, oneLinerFor as line, displayHost } from "@/data/projects";
import { SITE_URL } from "@/data/site";
import { caseBodies } from "@/data/case-bodies";
import { headSrc } from "@/data/heads";
import { chapterFor } from "@/data/timeline";
import { useT } from "@/lib/useT";

export const Route = createFileRoute("/work/$slug")({
  loader: ({ params }) => {
    const project = getProject(params.slug);
    if (!project) throw notFound();
    return project;
  },
  head: ({ loaderData, match }) => {
    if (!loaderData) return { meta: [] };
    const image = `${SITE_URL}${loaderData.imageUrl ?? "/og.jpg"}`;
    const description = line(loaderData, match.context.locale);
    return {
      meta: [
        { title: `${loaderData.name} — Olzhas Koishybek` },
        { name: "description", content: description },
        { property: "og:title", content: `${loaderData.name} — Olzhas Koishybek` },
        { property: "og:description", content: description },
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
  const chapter = chapterFor(project.slug);
  // Employment entries are not part of the browsable sequence, and the ends wrap.
  const ring = projects.filter((p) => p.category !== "employment");
  const at = ring.findIndex((p) => p.slug === project.slug);
  const prev = at === -1 ? undefined : ring[(at - 1 + ring.length) % ring.length];
  const next = at === -1 ? undefined : ring[(at + 1) % ring.length];

  return (
    <>
      <SiteHeader current="work" />
      <main className="wrap pt-[calc(var(--header-h)+6svh)]">
        <div className="flex items-center justify-between text-[14px]">
          <Link to="/work" className="group inline-flex items-center gap-2 font-medium">
            <ArrowLeft className="transition-transform duration-300 group-hover:-translate-x-1" />
            <span className="link-line">{t.work.backToWork}</span>
          </Link>
          {at !== -1 && (
            <span className="text-ink-2 tabular-nums">
              {String(at + 1).padStart(2, "0")} / {String(ring.length).padStart(2, "0")}
            </span>
          )}
        </div>

        <div className="mt-12 grid gap-10 md:mt-16 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
          <div>
            <h1 className="text-[clamp(40px,5.4vw,88px)] leading-[0.98] tracking-[-0.04em]">
              {project.name}
            </h1>
            <p className="mt-6 max-w-[720px] text-[clamp(17px,1.4vw,21px)] leading-[1.45] text-ink-2">
              {line(project, locale)}
            </p>
          </div>
          {chapter && (
            <Link
              to="/"
              hash="experience"
              className="group flex items-center gap-3 self-end rounded-[14px] py-2 pr-4 pl-1 transition-colors hover:bg-chip"
            >
              <img
                src={headSrc(chapter.head, "sm")}
                alt=""
                className="-my-3 h-[72px] w-[70px] object-contain transition-transform duration-500 group-hover:-rotate-6"
              />
              <span className="text-[13px] leading-[1.35]">
                <span className="block text-ink-2">{t.work.chapter}</span>
                <span className="block font-medium">{chapter.copy[locale].org}</span>
              </span>
            </Link>
          )}
        </div>

        <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-line pt-5 text-[14px] md:grid-cols-4">
          <div>
            <dt className="text-ink-2">{t.work.year}</dt>
            <dd className="mt-1 font-medium">{project.year}</dd>
          </div>
          <div>
            <dt className="text-ink-2">{t.work.status}</dt>
            <dd className="mt-1 font-medium">{t.status[project.status]}</dd>
          </div>
          <div className="col-span-2">
            <dt className="text-ink-2">{t.work.stack}</dt>
            <dd className="mt-1 font-medium">{project.stack.join(", ")}</dd>
          </div>
        </dl>

        {(project.url || project.repo) && (
          <div className="mt-8 flex flex-wrap gap-2">
            {project.url && (
              <a
                className="chip-btn !bg-ink !text-white hover:opacity-85"
                href={project.url}
                target="_blank"
                rel="noreferrer"
              >
                {t.work.openLive}
                <ArrowUpRight />
              </a>
            )}
            {project.repo && (
              <a className="chip-btn" href={project.repo} target="_blank" rel="noreferrer">
                {t.work.viewCode}
                <ArrowUpRight />
              </a>
            )}
          </div>
        )}

        <div className="relative mt-10 aspect-[16/10] overflow-hidden rounded-[16px] bg-chip md:aspect-[16/9]">
          {project.url ? (
            <a
              href={project.url}
              target="_blank"
              rel="noreferrer"
              className="group block h-full w-full"
              aria-label={`${t.work.openLive}: ${displayHost(project.url)}`}
            >
              <ProjectShot project={project} eager className="object-top" />
              <span className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3.5 py-1.5 text-[13px] font-medium backdrop-blur transition-transform duration-300 group-hover:-translate-y-0.5">
                {displayHost(project.url)}
                <ArrowUpRight size={13} />
              </span>
            </a>
          ) : (
            <ProjectShot project={project} eager className="object-top" />
          )}
        </div>

        {project.gallery?.length ? (
          <div className="mt-4 flex gap-4 overflow-x-auto pb-2">
            {project.gallery.slice(0, 3).map((src) => (
              <img
                key={src}
                src={src}
                alt=""
                loading="lazy"
                className="w-[240px] shrink-0 rounded-[14px] border border-line md:w-[300px]"
              />
            ))}
          </div>
        ) : null}

        <div className="mt-16 grid gap-8 md:mt-24 md:grid-cols-[minmax(0,0.34fr)_minmax(0,0.66fr)] md:gap-12">
          <div>
            {project.metric && (
              <p className="text-[clamp(20px,1.7vw,26px)] leading-[1.25] tracking-[-0.015em]">
                {project.metric}
              </p>
            )}
          </div>
          <div className="max-w-[720px] space-y-5 text-[17px] leading-[1.7] md:text-[18px]">
            {body?.length ? (
              body.map((p) => <p key={p}>{p}</p>)
            ) : (
              <p className="text-ink-2">{t.work.soon}</p>
            )}
          </div>
        </div>

        {prev && next && (
          <nav className="mt-24 grid grid-cols-2 gap-6 border-t border-line pt-8">
            <Link to="/work/$slug" params={{ slug: prev.slug }} className="group">
              <span className="flex items-center gap-2 text-[13px] text-ink-2">
                <ArrowLeft size={13} /> {t.work.prev}
              </span>
              <span className="mt-2 block text-[clamp(20px,2.2vw,32px)] leading-tight tracking-[-0.02em] transition-transform duration-500 group-hover:-translate-x-1">
                {prev.name}
              </span>
            </Link>
            <Link to="/work/$slug" params={{ slug: next.slug }} className="group text-right">
              <span className="flex items-center justify-end gap-2 text-[13px] text-ink-2">
                {t.work.next} <ArrowRight size={13} />
              </span>
              <span className="mt-2 block text-[clamp(20px,2.2vw,32px)] leading-tight tracking-[-0.02em] transition-transform duration-500 group-hover:translate-x-1">
                {next.name}
              </span>
            </Link>
          </nav>
        )}
      </main>
      <SiteFooter />
    </>
  );
}
