import type { Project } from "@/data/projects";
import { headSrc } from "@/data/heads";
import { chapterFor } from "@/data/timeline";

/** The project's screenshot, or — for work with nothing to show — the head from its chapter. */
export function ProjectShot({
  project,
  className = "",
  eager = false,
}: {
  project: Pick<Project, "name" | "imageUrl" | "slug">;
  className?: string;
  eager?: boolean;
}) {
  if (project.imageUrl) {
    return (
      <img
        src={project.imageUrl}
        alt={`${project.name} screenshot`}
        loading={eager ? "eager" : "lazy"}
        className={`h-full w-full object-cover ${className}`}
      />
    );
  }
  const head = chapterFor(project.slug)?.head ?? "neutral";
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-chip">
      <img
        src={headSrc(head, "sm")}
        alt=""
        className="h-[42%] max-h-[260px] w-auto object-contain"
      />
      <span className="text-[14px] font-medium">{project.name}</span>
    </div>
  );
}
