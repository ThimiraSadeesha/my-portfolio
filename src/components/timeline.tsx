import { useRef } from "react";
import { motion, useScroll } from "motion/react";

import type { Job } from "@/data/profile";

/** The line draws itself as the reader scrolls through the entries. */
export default function Timeline({ jobs }: { jobs: Job[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 75%", "end 60%"],
  });

  return (
    <div ref={ref} className="relative mx-auto max-w-3xl">
      <div className="absolute top-2 bottom-0 left-[11px] w-0.5 bg-line" />
      <motion.div
        style={{ scaleY: scrollYProgress }}
        className="absolute top-2 bottom-0 left-[10px] w-1 origin-top rounded-full bg-accent"
      />
      <ol className="flex flex-col gap-14">
        {jobs.map((job) => (
          <motion.li
            key={job.title}
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ type: "spring", duration: 0.6, bounce: 0.2 }}
            className="relative pl-12 sm:pl-16"
          >
            <span
              aria-hidden
              className="absolute top-1 left-0 flex h-6 w-6 items-center justify-center rounded-full border-2 border-accent bg-ground"
            >
              <span className="h-2.5 w-2.5 rounded-full bg-accent" />
            </span>
            <h3 className="text-xl font-bold sm:text-2xl">
              {job.title}{" "}
              <a
                href={job.href}
                target="_blank"
                rel="noreferrer"
                className="text-accent underline-offset-4 hover:underline"
              >
                @{job.organisation}
              </a>
            </h3>
            <p className="mt-1 font-medium">
              {job.period}
              {job.location && ` | ${job.location}`}
            </p>
            <p className="mt-3 leading-relaxed text-soft">{job.description}</p>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}
