import { ArrowDown, Download, Mail } from "lucide-react";
import { profile, highlights } from "../data/resume";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-40 pb-24 md:pt-48 md:pb-32">
      <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_60%_60%_at_50%_0%,black,transparent)]" />
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 h-96 w-[42rem] rounded-full bg-accent-2/10 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-6">
        <p className="font-mono text-sm text-accent mb-5">Hi, I&rsquo;m</p>
        <h1 className="text-4xl md:text-6xl font-semibold text-heading tracking-tight max-w-3xl">
          {profile.name}
        </h1>
        <p className="mt-4 text-xl md:text-2xl text-text-dim max-w-2xl">{profile.title}</p>
        <p className="mt-6 text-base md:text-lg text-text max-w-2xl leading-relaxed">
          {profile.tagline}
        </p>

        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-bg hover:opacity-90 transition-opacity"
          >
            <Mail size={16} /> Get in touch
          </a>
          <a
            href="#experience"
            className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium text-heading hover:border-accent/50 transition-colors"
          >
            <Download size={16} /> View experience
          </a>
        </div>

        <dl className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 border-t border-border pt-10">
          {highlights.map((h) => (
            <div key={h.label}>
              <dt className="sr-only">{h.label}</dt>
              <dd className="text-2xl md:text-3xl font-semibold text-heading font-mono">{h.value}</dd>
              <dd className="mt-1 text-xs md:text-sm text-text-dim">{h.label}</dd>
            </div>
          ))}
        </dl>
      </div>

      <a
        href="#about"
        className="hidden md:flex absolute bottom-8 left-1/2 -translate-x-1/2 flex-col items-center gap-2 text-text-dim hover:text-accent transition-colors"
        aria-label="Scroll to About"
      >
        <ArrowDown size={18} className="animate-bounce" />
      </a>
    </section>
  );
}
