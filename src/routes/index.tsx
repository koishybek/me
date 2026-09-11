import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/Nav";
import { Grain } from "@/components/Grain";
import { SiteFooter } from "@/components/SiteFooter";
import { Hero } from "@/components/sections/Hero";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { MoreProjects } from "@/components/sections/MoreProjects";
import { Experience } from "@/components/sections/Experience";
import { Guestbook } from "@/components/sections/Guestbook";
import { About } from "@/components/sections/About";

const description =
  "Two years of production experience — RAG pipelines, LLM integration, IoT anomaly detection and the apps people use on top of them. Almaty-based, open to full-time roles.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Olzhas Koishybek — AI / LLM Engineer" },
      { name: "description", content: description },
      { property: "og:title", content: "Olzhas Koishybek — AI / LLM Engineer" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Grain />
      <Nav />
      <main>
        <Hero />
        <SelectedWork />
        <MoreProjects />
        <Experience />
        <Guestbook />
        <About />
      </main>
      <SiteFooter />
    </>
  );
}
