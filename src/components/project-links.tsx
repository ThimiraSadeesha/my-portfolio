import { ExternalLinkIcon } from "lucide-react";
import { FaGithub } from "react-icons/fa6";

import { repoUrl, type Project } from "@/data/projects";

const linkClass =
  "text-accent flex items-center gap-1.5 underline-offset-4 hover:underline";

export default function ProjectLinks({ project }: { project: Project }) {
  return (
    <p className="flex gap-6 text-sm font-semibold">
      {project.repo && (
        <a
          className={linkClass}
          href={repoUrl(project.repo)}
          target="_blank"
          rel="noreferrer"
          aria-label={`${project.name} source code`}
        >
          <FaGithub aria-hidden className="h-4 w-4" />
          Source
        </a>
      )}
      {project.link && (
        <a
          className={linkClass}
          href={project.link.href}
          target="_blank"
          rel="noreferrer"
          aria-label={`${project.name} on ${project.link.label}`}
        >
          <ExternalLinkIcon aria-hidden className="h-4 w-4" />
          {project.link.label}
        </a>
      )}
    </p>
  );
}
