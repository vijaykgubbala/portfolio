import { summary } from "../data/resume";
import SectionHeading from "./SectionHeading";

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-24 scroll-mt-16">
      <SectionHeading eyebrow="About" title="Architecting the bridge between legacy and AI-native systems" />
      <p className="max-w-3xl text-base md:text-lg leading-relaxed text-text">{summary}</p>
    </section>
  );
}
