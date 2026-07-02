import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { experience, type ExperienceEntry, type Project } from "../data/resume";
import SectionHeading from "./SectionHeading";

function ProjectBlock({ project }: { project: Project }) {
  return (
    <div className="mt-6 first:mt-0">
      <p className="text-heading font-medium">{project.title}</p>
      <p className="text-xs text-accent font-mono mt-1">{project.role}</p>
      <ul className="mt-3 space-y-2">
        {project.bullets.map((b, i) => (
          <li key={i} className="text-sm text-text leading-relaxed pl-4 relative before:content-['—'] before:absolute before:left-0 before:text-text-dim">
            {b}
          </li>
        ))}
      </ul>
      <div className="mt-4 flex flex-wrap gap-2">
        {project.technologies.map((t) => (
          <span key={t} className="rounded-full bg-surface-2 border border-border px-2.5 py-1 text-[11px] text-text-dim">
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

function EntryCard({ entry, defaultOpen }: { entry: ExperienceEntry; defaultOpen: boolean }) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="relative pl-10">
      <span className="absolute left-0 top-1.5 h-3 w-3 rounded-full bg-accent ring-4 ring-bg" />
      <span className="absolute left-[5px] top-4 bottom-0 w-px bg-border" />

      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full text-left rounded-2xl border border-border bg-surface p-6 hover:border-accent/40 transition-colors"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-lg font-medium text-heading">{entry.role}</h3>
            <p className="text-sm text-accent">{entry.company}</p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <span className="text-xs font-mono text-text-dim whitespace-nowrap">{entry.period}</span>
            <ChevronDown size={18} className={`text-text-dim transition-transform ${open ? "rotate-180" : ""}`} />
          </div>
        </div>

        {entry.context && <p className="mt-3 text-sm text-text-dim">{entry.context}</p>}

        {open && (
          <div className="mt-4 pt-4 border-t border-border" onClick={(e) => e.stopPropagation()}>
            {entry.projects.map((p) => (
              <ProjectBlock key={p.title} project={p} />
            ))}
          </div>
        )}
      </button>
    </div>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-6 py-24 scroll-mt-16">
      <SectionHeading eyebrow="Experience" title="Two decades of shipping, modernizing, and now, AI-accelerating enterprise systems" />

      <div className="space-y-8">
        {experience.map((entry, i) => (
          <EntryCard key={entry.company + entry.period} entry={entry} defaultOpen={i < 2} />
        ))}
      </div>
    </section>
  );
}
