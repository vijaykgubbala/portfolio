import { Award, GraduationCap } from "lucide-react";
import { certifications, education } from "../data/resume";
import SectionHeading from "./SectionHeading";

export default function Certifications() {
  return (
    <section id="certifications" className="bg-surface/40 border-y border-border">
      <div className="mx-auto max-w-6xl px-6 py-24 scroll-mt-16">
        <SectionHeading eyebrow="Credentials" title="Certifications & education" />

        <div className="grid md:grid-cols-2 gap-10">
          <div>
            <h3 className="flex items-center gap-2 text-heading font-medium mb-5">
              <Award size={18} className="text-accent" /> Certifications
            </h3>
            <ul className="space-y-4">
              {certifications.map((c) => (
                <li key={c.name} className="rounded-xl border border-border bg-surface p-4">
                  <p className="text-sm text-heading font-medium">{c.name}</p>
                  <p className="text-xs text-text-dim mt-1">
                    {c.issuer}
                    {c.date && <span> · {c.date}</span>}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="flex items-center gap-2 text-heading font-medium mb-5">
              <GraduationCap size={18} className="text-accent" /> Education
            </h3>
            <ul className="space-y-4">
              {education.map((e) => (
                <li key={e.degree} className="rounded-xl border border-border bg-surface p-4">
                  <p className="text-sm text-heading font-medium">{e.degree}</p>
                  <p className="text-xs text-text-dim mt-1">{e.school}</p>
                  <p className="text-xs text-text-dim mt-1">{e.date}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
