import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";

import { ContactButton } from "@/components/contact-dialog";
import CursorTrail from "@/components/cursor-trail";
import ProjectShowcase from "@/components/project-showcase";
import SectionHeading from "@/components/section-heading";
import Seo from "@/components/seo";
import SkillsShowcase from "@/components/skills-showcase";
import { PROJECTS } from "@/data/projects";

const FEATURED = PROJECTS.filter((project) => project.featured);

const rise = (delay: number) => ({
  initial: { y: 60, opacity: 0 },
  animate: { y: 0, opacity: 1 },
  transition: { duration: 0.6, delay, ease: "easeOut" as const },
});

export default function Home() {
  const hero = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: hero,
    offset: ["start start", "end start"],
  });
  // The hero drifts down and fades as the page scrolls over it.
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "35%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <>
      <Seo />
      <CursorTrail />

      <section
        ref={hero}
        className="shell flex min-h-[calc(100svh-5rem)] items-center overflow-hidden pb-20"
      >
        <motion.div style={{ y, opacity }}>
          <motion.h1
            {...rise(0)}
            className="text-[clamp(2.75rem,8.5vw,7rem)] leading-[1.05] font-bold tracking-tight text-accent"
          >
            Thimira Sadeesha
          </motion.h1>
          <motion.p
            {...rise(0.1)}
            className="mt-4 text-xl font-semibold sm:text-3xl"
          >
            Forward Deployed{" "}
            <span className="text-accent">Software Engineer</span>
          </motion.p>
          <motion.p
            {...rise(0.2)}
            className="mt-8 max-w-3xl text-lg leading-relaxed font-medium sm:text-2xl sm:leading-relaxed"
          >
            <span className="font-semibold text-accent">Hi</span>, I work
            alongside clients to build, connect and run the software their
            operations depend on.
          </motion.p>
          <motion.div {...rise(0.3)} className="mt-10 flex flex-wrap gap-4">
            <ContactButton className="button" />
            <Link href="/about" className="button-quiet">
              About me
            </Link>
          </motion.div>
        </motion.div>
      </section>

      <section className="shell overflow-x-clip pb-28 lg:pb-40">
        <SectionHeading>Projects</SectionHeading>
        <ProjectShowcase projects={FEATURED} />
        <div className="mt-14 text-center">
          <Link href="/projects" className="button-quiet">
            See more projects
          </Link>
        </div>
      </section>

      <section className="shell overflow-x-clip pb-28 lg:pb-40">
        <SectionHeading>Skills</SectionHeading>
        <SkillsShowcase />
      </section>
    </>
  );
}
