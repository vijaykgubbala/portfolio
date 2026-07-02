import { profile } from "../data/resume";

export default function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-6xl px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-text-dim">
        <p>&copy; {new Date().getFullYear()} {profile.name}. Built with React, Vite &amp; Tailwind.</p>
        <a href="#top" className="hover:text-accent transition-colors">
          Back to top
        </a>
      </div>
    </footer>
  );
}
