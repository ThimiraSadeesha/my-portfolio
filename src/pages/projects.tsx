import ProjectCard from "@/components/project-card";
import Seo from "@/components/seo";
import { siteMetadata } from "@/data/siteMetaData.mjs";
import { PROJECTS } from "@/data/projects";

export default function Projects() {
  return (
    <section className="shell pt-10 pb-24 md:pt-16 lg:pb-32">
      <Seo
        title="Projects | Thimira Sadeesha"
        description="Projects by Thimira Sadeesha: a cloud simulator in Go and Rust, a self-run Kubernetes cluster, database tooling, IoT and mobile apps."
        path="/projects"
      />
      <h1 className="heading">Projects</h1>
      <p className="mt-4 mb-12 text-lg text-soft">
        A selection of my work. The rest is on{" "}
        <a
          className="font-medium text-accent underline-offset-4 hover:underline"
          href={`${siteMetadata.github}?tab=repositories`}
          target="_blank"
          rel="noreferrer"
        >
          GitHub
        </a>
        .
      </p>
      <ul className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {PROJECTS.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </ul>
    </section>
  );
}
