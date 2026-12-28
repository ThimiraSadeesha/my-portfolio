import { motion } from "motion/react";

import { TechIcon } from "@/components/tech-chip";
import { SKILLS } from "@/data/tech";

export default function SkillsShowcase() {
  return (
    <div className="flex flex-col gap-6">
      {SKILLS.map(({ group, items }) => (
        <div key={group}>
          <h3 className="mb-2.5 text-sm font-semibold">{group}</h3>
          <motion.ul
            initial="hidden"
            whileInView="shown"
            viewport={{ once: true, margin: "-40px" }}
            transition={{ staggerChildren: 0.06 }}
            className="flex flex-wrap gap-2 sm:gap-2.5"
          >
            {items.map((name) => (
              <motion.li
                key={name}
                variants={{
                  hidden: { x: 40, opacity: 0 },
                  shown: { x: 0, opacity: 1 },
                }}
                whileHover={{ y: -3 }}
                className="flex items-center gap-2 rounded-lg border border-line bg-ground px-3 py-1.5 text-sm font-medium shadow-sm transition-colors hover:border-accent/50"
              >
                <TechIcon name={name} className="h-4.5 w-4.5" />
                {name}
              </motion.li>
            ))}
          </motion.ul>
        </div>
      ))}
    </div>
  );
}
