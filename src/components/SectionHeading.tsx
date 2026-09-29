import type { ReactNode } from "react";

export default function SectionHeading({
  eyebrow,
  children,
  className = "",
  quiet = false,
}: {
  eyebrow?: string;
  children: ReactNode;
  className?: string;
  quiet?: boolean;
}) {
  return (
    <header className={`${quiet ? "mb-6 md:mb-8" : "mb-10 md:mb-12"} ${className}`}>
      {eyebrow ? (
        <div className="flex items-center gap-3 mb-4">
          <span className="w-10 h-px bg-primary" />
          <span className="font-mono text-tertiary uppercase tracking-[0.3em] text-xs">
            {eyebrow}
          </span>
        </div>
      ) : null}
      <h2
        className={`font-extrabold font-[family-name:var(--font-headline)] tracking-tighter leading-[0.95] text-on-surface ${
          quiet ? "text-3xl sm:text-4xl" : "text-4xl sm:text-5xl lg:text-6xl"
        }`}
      >
        {children}
      </h2>
    </header>
  );
}
