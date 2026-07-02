import { Mail, MapPin, Phone } from "lucide-react";
import { profile } from "../data/resume";
import SectionHeading from "./SectionHeading";

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} width={20} height={20} aria-hidden="true">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.38-1.85 3.61 0 4.28 2.38 4.28 5.47v6.27zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z" />
    </svg>
  );
}

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 py-24 scroll-mt-16">
      <SectionHeading eyebrow="Contact" title="Let's build something reliable, and a little AI-accelerated" />

      <div className="grid md:grid-cols-3 gap-6">
        <a
          href={`mailto:${profile.email}`}
          className="rounded-2xl border border-border bg-surface p-6 hover:border-accent/40 transition-colors flex items-start gap-4"
        >
          <Mail className="text-accent shrink-0" size={20} />
          <div>
            <p className="text-sm text-heading font-medium">Email</p>
            <p className="text-sm text-text-dim mt-1 break-all">{profile.email}</p>
          </div>
        </a>

        <a
          href={profile.linkedin}
          target="_blank"
          rel="noreferrer"
          className="rounded-2xl border border-border bg-surface p-6 hover:border-accent/40 transition-colors flex items-start gap-4"
        >
          <LinkedinIcon className="text-accent shrink-0" />
          <div>
            <p className="text-sm text-heading font-medium">LinkedIn</p>
            <p className="text-sm text-text-dim mt-1">/in/gvk1977</p>
          </div>
        </a>

        <div className="rounded-2xl border border-border bg-surface p-6 flex items-start gap-4">
          <Phone className="text-accent shrink-0" size={20} />
          <div>
            <p className="text-sm text-heading font-medium">Phone</p>
            <p className="text-sm text-text-dim mt-1">{profile.phone}</p>
          </div>
        </div>
      </div>

      <p className="mt-8 flex items-center gap-2 text-sm text-text-dim">
        <MapPin size={16} className="text-accent" /> {profile.location}
      </p>
    </section>
  );
}
