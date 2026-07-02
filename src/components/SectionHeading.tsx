export default function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="mb-12">
      <p className="font-mono text-sm text-accent mb-3">{eyebrow}</p>
      <h2 className="text-2xl md:text-4xl font-semibold text-heading tracking-tight max-w-2xl">{title}</h2>
    </div>
  );
}
