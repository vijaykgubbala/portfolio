import { skillGroups } from "../data/resume";
import SectionHeading from "./SectionHeading";

export default function Skills() {
  return (
    <section id="skills" className="bg-surface/40 border-y border-border">
      <div className="mx-auto max-w-6xl px-6 py-24 scroll-mt-16">
        <SectionHeading eyebrow="Skills" title="A full-stack toolbox, from mainframe-era .NET to modern LLM pipelines" />

        <div className="grid md:grid-cols-2 gap-6">
          {skillGroups.map((group) => (
            <div
              key={group.title}
              className="rounded-2xl border border-border bg-surface p-6 hover:border-accent/40 transition-colors"
            >
              <h3 className="text-heading font-medium mb-4">{group.title}</h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full bg-surface-2 border border-border px-3 py-1 text-xs text-text-dim"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
