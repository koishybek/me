import { createFileRoute, Link } from "@tanstack/react-router";
import { Nav } from "@/components/Nav";
import { Grain } from "@/components/Grain";
import { SiteFooter } from "@/components/SiteFooter";
import { GuestbookCard, useGuestbook } from "@/components/sections/Guestbook";
import { Reveal, Item, revealChild } from "@/components/motion-primitives";
import { useT } from "@/lib/useT";

export const Route = createFileRoute("/guestbook")({
  head: () => ({
    meta: [
      { title: "Guestbook — Olzhas Koishybek" },
      {
        name: "description",
        content: "Notes left by people reading Olzhas Koishybek's portfolio, from all over.",
      },
      { property: "og:title", content: "Guestbook — Olzhas Koishybek" },
      { property: "og:description", content: "Notes left by readers from all over." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: GuestbookPage,
});

function GuestbookPage() {
  const { t } = useT();
  const { entries } = useGuestbook(200);

  return (
    <>
      <Grain />
      <Nav />
      <main className="container-page py-16">
        <Link to="/" className="link-underline text-[16px]">
          {t.guestbook.home}
        </Link>
        <Reveal className="mt-8">
          <Item variants={revealChild}>
            <h1 className="section-title">{t.guestbook.allTitle}</h1>
          </Item>
          <Item variants={revealChild}>
            <p className="mt-2 text-[17px] text-ink-soft">{t.guestbook.newestFirst}</p>
          </Item>

          <div className="mt-8 flex flex-wrap gap-4">
            {entries.map((e) => (
              <GuestbookCard key={e.id} e={e} />
            ))}
            {entries.length === 0 && (
              <p className="text-[16px] text-ink-soft">{t.guestbook.empty}</p>
            )}
          </div>
        </Reveal>
      </main>
      <SiteFooter />
    </>
  );
}
