import type { Dictionary } from "@/app/[lang]/dictionaries";
import Section from "@/components/Section";
import SectionHeading from "@/components/SectionHeading";

type ExpDict = Dictionary["experience"];

export default function ExperienceSection({ dict }: { dict: ExpDict }) {
  return (
    <Section id="experience" className="pt-4 md:pt-6">
      <SectionHeading eyebrow={dict.eyebrow} quiet>
        {dict.sectionTitle}
      </SectionHeading>

      <ol className="border-t border-outline-variant/10">
        {dict.items.map((item) => (
          <li
            key={item.title}
            className="grid grid-cols-1 md:grid-cols-[9rem_1fr] gap-1 md:gap-8 py-4 border-b border-outline-variant/10"
          >
            <span className="font-mono text-sm text-white/40 pt-1">
              {item.period}
            </span>
            <div>
              <h3 className="text-lg font-[family-name:var(--font-headline)] font-semibold text-on-surface">
                {item.title}
                <span className="text-primary font-medium"> · {item.company}</span>
              </h3>
              <p className="text-on-surface-variant text-sm leading-relaxed mt-1 max-w-3xl">
                {item.description}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
