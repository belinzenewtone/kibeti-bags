import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
};

export function SectionHeading({ eyebrow, title, description, className }: SectionHeadingProps) {
  return (
    <div className={cn("space-y-2", className)}>
      {eyebrow ? <p className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--accent)]">{eyebrow}</p> : null}
      <h2 className="font-serif text-3xl text-[var(--text-primary)]">{title}</h2>
      {description ? <p className="max-w-2xl text-[var(--text-secondary)]">{description}</p> : null}
    </div>
  );
}
