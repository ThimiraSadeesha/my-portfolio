import { motion } from "motion/react";

export default function SectionHeading({ children }: { children: string }) {
  return (
    <motion.h2
      initial={{ y: 40, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="mb-12 text-center heading lg:mb-16"
    >
      {children}
    </motion.h2>
  );
}
