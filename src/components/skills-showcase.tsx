import { TechIcon } from "@/components/tech-chip";
import { SKILL_ROWS, type Tech } from "@/data/tech";

function SkillList({ items, copy = false }: { items: Tech[]; copy?: boolean }) {
  return (
    <ul
      aria-hidden={copy || undefined}
      className={`flex shrink-0 motion-reduce:shrink motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-y-6 ${
        copy ? "motion-reduce:hidden" : ""
      }`}
    >
      {items.map((name) => (
        <li
          key={name}
          className="flex items-center gap-3 px-5 font-semibold whitespace-nowrap sm:px-7 sm:text-lg"
        >
          <TechIcon name={name} className="h-7 w-7 sm:h-8 sm:w-8" />
          {name}
        </li>
      ))}
    </ul>
  );
}

/** Two rows sliding in opposite directions; hovering pauses both. */
export default function SkillsShowcase() {
  return (
    <div className="marquee-group flex flex-col gap-10 overflow-hidden py-2 motion-safe:[mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] sm:gap-12">
      {SKILL_ROWS.map((items, i) => (
        <div
          key={items[0]}
          className={`marquee ${i % 2 ? "[animation-direction:reverse]" : ""}`}
        >
          <SkillList items={items} />
          {/* The copy makes the loop seamless; screen readers skip it. */}
          <SkillList items={items} copy />
        </div>
      ))}
    </div>
  );
}
