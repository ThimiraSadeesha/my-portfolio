import Image from "next/image";
import { MapPinIcon } from "lucide-react";
import { motion } from "motion/react";

import SectionHeading from "@/components/section-heading";
import Seo from "@/components/seo";
import Timeline from "@/components/timeline";
import { EDUCATION, EXPERIENCE, RESULTS, WRITING } from "@/data/profile";
import profile from "@/public/images/TSProfile.png";

const rise = (delay: number) => ({
  initial: { y: 50, opacity: 0 },
  animate: { y: 0, opacity: 1 },
  transition: { duration: 0.6, delay, ease: "easeOut" as const },
});

const sectionClass = "shell pb-28 lg:pb-40";

export default function About() {
  return (
    <>
      <Seo
        title="About | Thimira Sadeesha"
        description="Thimira Sadeesha is a Forward Deployed Software Engineer at Maxim in Sri Lanka. Experience, education and writing."
        path="/about"
      />

      <section className="shell grid items-center gap-12 pt-8 pb-28 lg:grid-cols-[1fr_1.15fr] lg:gap-20 lg:pb-40">
        <motion.div {...rise(0)} className="mx-auto w-full max-w-md">
          <Image
            src={profile}
            alt="Thimira Sadeesha"
            sizes="(min-width: 1024px) 28rem, 90vw"
            className="h-auto w-full [mask-image:linear-gradient(black_82%,transparent)]"
            priority
          />
        </motion.div>
        <motion.div {...rise(0.15)}>
          <h1 className="heading">Hi, I&apos;m Sadeesha</h1>
          <div className="mt-7 flex flex-col gap-5 text-lg leading-relaxed">
            <p>
              I&apos;m a{" "}
              <strong className="font-semibold text-accent">
                Forward Deployed Software Engineer
              </strong>{" "}
              at Maxim. I build enterprise platforms that run daily operations
              for real clients: APIs, Go microservices, event-driven pipelines
              and the databases behind them. I also build n8n automations that
              take in orders from different customers and cut out repetitive
              manual work.
            </p>
            <p>
              I like finding out why a production system is slow, then fixing it
              properly. I&apos;m certified in Go, Docker, Neo4j and Postman, and
              working toward AWS Certified Cloud Practitioner.
            </p>
          </div>
          <p className="mt-7 flex items-center gap-2 font-medium">
            <MapPinIcon aria-hidden className="h-5 w-5 text-accent" />
            Sri Lanka
          </p>
        </motion.div>
      </section>

      <section className={sectionClass}>
        <SectionHeading>Experience</SectionHeading>
        <Timeline jobs={EXPERIENCE} />
      </section>

      <section className={sectionClass}>
        <SectionHeading>Results</SectionHeading>
        <ul className="mx-auto max-w-3xl">
          {RESULTS.map((result) => (
            <li
              key={result.label}
              className="grid gap-x-8 gap-y-1 border-b border-line py-5 sm:grid-cols-[11rem_1fr] sm:items-baseline"
            >
              <strong className="text-2xl font-bold text-accent">
                {result.figure}
              </strong>
              <span className="text-lg">
                <span className="font-semibold">{result.label}</span>{" "}
                <span className="text-soft">{result.detail}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className={sectionClass}>
        <SectionHeading>Education</SectionHeading>
        <Timeline jobs={EDUCATION} />
      </section>

      <section className={sectionClass}>
        <SectionHeading>Writing</SectionHeading>
        <ul className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
          {WRITING.map((post) => (
            <li key={post.href}>
              <a
                className="block h-full rounded-2xl border border-line p-6 shadow-sm transition-[border-color,box-shadow] hover:border-accent/50 hover:shadow-lg"
                href={post.href}
                target="_blank"
                rel="noreferrer"
              >
                <span className="text-lg font-semibold">{post.title}</span>
                <span className="mt-2 block text-soft">{post.detail}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
