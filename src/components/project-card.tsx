import { motion } from "motion/react";

import ProjectLinks from "@/components/project-links";
import TechChip from "@/components/tech-chip";
import type { Project } from "@/data/projects";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <motion.li
      initial={{ y: 50, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ type: "spring", duration: 0.6, bounce: 0.2 }}
      whileHover={{ y: -4 }}
      className="flex flex-col rounded-2xl border border-line bg-ground p-6 shadow-sm transition-[border-color,box-shadow] hover:border-accent/50 hover:shadow-lg"
    >
      <h2 className="text-xl font-semibold">{project.name}</h2>
      <p className="mt-3 grow leading-relaxed text-soft">
        {project.description}
      </p>
      <ul className="mt-5 flex flex-wrap gap-2">
        {project.stack.map((name) => (
          <TechChip key={name} name={name} />
        ))}
      </ul>
      <div className="mt-5 border-t border-line pt-4">
        <ProjectLinks project={project} />
      </div>
    </motion.li>
  );
}
