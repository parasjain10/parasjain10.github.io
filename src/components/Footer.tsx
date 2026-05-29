import { Mail } from "lucide-react";
import { Github, Linkedin } from "./BrandIcons";
import { profile } from "../data/portfolio";

export default function Footer() {
  return (
    <footer className="border-t border-white/5">
      <div className="max-w-6xl mx-auto px-6 md:px-10 py-10 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3 text-sm text-ink-300">
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-accent to-emerald2 text-ink-950 text-xs font-bold">
            PJ
          </span>
          © {new Date().getFullYear()} {profile.name}. Crafted with React,
          Tailwind & Framer Motion.
        </div>
        <div className="flex items-center gap-2">
          <a
            href={`mailto:${profile.email}`}
            className="p-2 rounded-lg text-ink-300 hover:text-white hover:bg-white/5 transition-colors"
            aria-label="Email"
          >
            <Mail size={18} />
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="p-2 rounded-lg text-ink-300 hover:text-white hover:bg-white/5 transition-colors"
            aria-label="GitHub"
          >
            <Github size={18} />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="p-2 rounded-lg text-ink-300 hover:text-white hover:bg-white/5 transition-colors"
            aria-label="LinkedIn"
          >
            <Linkedin size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
