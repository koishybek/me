import type { Project } from "@/data/projects";

export function ProjectShot({
  project,
  className = "",
  eager = false,
}: {
  project: Pick<Project, "name" | "imageUrl">;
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
  return (
    <div
      className={`flex h-full w-full items-center justify-center bg-paper-deep text-[14px] text-ink-soft ${className}`}
    >
      {project.name}
    </div>
  );
}
