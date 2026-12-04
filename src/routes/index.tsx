import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { Stage } from "@/components/home/Stage";
import { HEAD_SIZES, headSrc, headSrcSet } from "@/data/heads";
import { WorkSection } from "@/components/home/WorkSection";
import { Contacts } from "@/components/home/Contacts";
import { Dots } from "@/components/home/Dots";
import { useHomeScroll } from "@/components/home/useHomeScroll";
import { STAGE_HEADS, timeline } from "@/data/timeline";
import { useT } from "@/lib/useT";
import { ui } from "@/data/ui";

export const Route = createFileRoute("/")({
  head: ({ match }) => ({
    meta: [
      { title: ui[match.context.locale].meta.title },
      { name: "description", content: ui[match.context.locale].meta.description },
      { property: "og:title", content: ui[match.context.locale].meta.title },
      { property: "og:description", content: ui[match.context.locale].meta.description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      // The first three heads are on screen at load; fetch them with the page.
      ...STAGE_HEADS.slice(0, 3).map((key) => ({
        rel: "preload",
        as: "image",
        type: "image/webp",
        href: headSrc(key),
        imageSrcSet: headSrcSet(key),
        imageSizes: HEAD_SIZES,
      })),
    ],
  }),
  component: Index,
});

function Index() {
  const { t, locale } = useT();
  const steps = STAGE_HEADS.length;
  const home = useHomeScroll(steps);
  const stops = [
    t.nav.about,
    ...timeline.map((item) => item.copy[locale].org),
    t.nav.work,
    t.nav.contacts,
  ];

  return (
    <>
      <SiteHeader current={home.section} onNavigate={home.goToSection} />
      <main>
        <Stage
          step={home.step}
          goTo={home.goTo}
          stageRef={home.stageRef}
          probeRef={home.probeRef}
        />
        <WorkSection sectionRef={home.workRef} />
        <Contacts sectionRef={home.contactsRef} />
      </main>
      <Dots labels={stops} current={home.stop} onGo={home.goTo} label={t.stage.goTo} />
    </>
  );
}
