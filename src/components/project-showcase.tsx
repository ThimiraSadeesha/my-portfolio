import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

import ProjectLinks from "@/components/project-links";
import TechChip, { TechIcon } from "@/components/tech-chip";
import type { Project } from "@/data/projects";

/** Numbered titles; on large screens the active one fills the panel beside it. */
export default function ProjectShowcase({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState(0);
  const project = projects[active];

  return (
    <div className="grid items-center gap-16 lg:grid-cols-[1fr_1.1fr]">
      <ol className="flex flex-col gap-12 lg:gap-9">
        {projects.map((item, i) => (
          <li key={item.name} onMouseEnter={() => setActive(i)}>
            <h3 className="text-3xl font-bold sm:text-4xl">
              <span className="text-accent lg:hidden">
                {i + 1}. {item.name}
              </span>
              <button
                type="button"
                aria-pressed={active === i}
                onClick={() => setActive(i)}
                onFocus={() => setActive(i)}
                className={`relative hidden text-left transition-colors duration-300 lg:block ${
                  active === i ? "text-accent" : "text-soft/80"
                }`}
              >
                {i + 1}. {item.name}
                <span
                  aria-hidden
                  className={`absolute -bottom-2 left-0 h-1 w-full origin-left rounded-full bg-accent transition-transform duration-300 ${
                    active === i ? "" : "scale-x-0"
                  }`}
                />
              </button>
            </h3>
            <div className="mt-4 lg:hidden">
              <p className="leading-relaxed text-soft">{item.description}</p>
              <ul className="my-5 flex flex-wrap gap-2">
                {item.stack.map((name) => (
                  <TechChip key={name} name={name} />
                ))}
              </ul>
              <ProjectLinks project={item} />
            </div>
          </li>
        ))}
      </ol>

      <div
        aria-live="polite"
        className="hidden min-h-[25rem] overflow-hidden rounded-3xl bg-tint p-10 lg:block"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={project.name}
            initial={{ x: 40, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -24, opacity: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
          >
            <ul className="mb-8 flex gap-5">
              {project.stack.map((name, i) => (
                <motion.li
                  key={name}
                  initial={{ y: 16, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.08 + i * 0.06 }}
                  className="flex flex-col items-center gap-2.5 text-sm font-medium"
                >
                  <span className="flex h-20 w-20 items-center justify-center rounded-2xl bg-ground shadow-sm">
                    <TechIcon name={name} className="h-10 w-10" />
                  </span>
                  {name}
                </motion.li>
              ))}
            </ul>
            <p className="mb-8 text-lg leading-relaxed text-soft">
              {project.description}
            </p>
            <ProjectLinks project={project} />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
