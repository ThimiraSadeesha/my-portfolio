import { TECH, type Tech } from "@/data/tech";

export function TechIcon({
  name,
  className,
}: {
  name: Tech;
  className?: string;
}) {
  const { icon: Icon, ...rest } = TECH[name];
  return (
    <Icon
      aria-hidden
      className={className}
      style={"color" in rest ? { color: rest.color } : undefined}
    />
  );
}

/** Small tag used on project cards. */
export default function TechChip({ name }: { name: Tech }) {
  return (
    <li className="flex items-center gap-1.5 rounded-full border border-line bg-ground px-3 py-1 text-sm font-medium">
      <TechIcon name={name} className="h-3.5 w-3.5" />
      {name}
    </li>
  );
}
