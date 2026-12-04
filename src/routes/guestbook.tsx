import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { GuestbookCard, GuestbookForm, useGuestbook } from "@/components/Guestbook";
import { headSrc } from "@/data/heads";
import { useT } from "@/lib/useT";
import { ui } from "@/data/ui";

export const Route = createFileRoute("/guestbook")({
  head: ({ match }) => {
    const m = ui[match.context.locale].meta;
    return {
      meta: [
        { title: m.guestbookTitle },
        { name: "description", content: m.guestbookDescription },
        { property: "og:title", content: m.guestbookTitle },
        { property: "og:description", content: m.guestbookDescription },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: GuestbookPage,
});

function GuestbookPage() {
  const { t } = useT();
  const { entries, loaded, failed, reload } = useGuestbook(200);

  return (
    <>
      <SiteHeader />
      <main className="wrap pt-[calc(var(--header-h)+8svh)]">
        <div className="flex items-end gap-4">
          <img
            src={headSrc("summer", "sm")}
            alt=""
            className="-mb-2 h-[88px] w-[86px] object-contain"
          />
          <h1 className="text-[clamp(40px,4.4vw,72px)] leading-none tracking-[-0.035em]">
            {t.guestbook.title}
          </h1>
        </div>
        <p className="mt-5 max-w-[520px] text-[15px] leading-[1.55] text-ink-2">
          {t.guestbook.invite}
        </p>

        <div className="mt-10 max-w-[980px]">
          <GuestbookForm onSigned={() => void reload()} />
        </div>

        <p className="mt-16 text-[14px] font-medium">{t.guestbook.newestFirst}</p>
        <div className="mt-5 gap-3 [column-fill:_balance] sm:columns-2 lg:columns-3 [&>*]:mb-3">
          {entries.map((e) => (
            <GuestbookCard key={e.id} e={e} />
          ))}
        </div>
        {loaded && failed && (
          <p className="text-[15px] text-ink-2" role="status">
            {t.guestbook.loadFailed}
          </p>
        )}
        {loaded && !failed && entries.length === 0 && (
          <p className="text-[15px] text-ink-2">{t.guestbook.empty}</p>
        )}
      </main>
      <SiteFooter />
    </>
  );
}
