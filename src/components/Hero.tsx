import { motion } from "framer-motion";
import { ArrowRight, Download, Mail, MapPin } from "lucide-react";
import { Github, Linkedin } from "./BrandIcons";
import { profile, stats } from "../data/portfolio";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative pt-32 md:pt-40 pb-16 md:pb-24 overflow-hidden"
    >
      <div className="absolute inset-0 dot-grid pointer-events-none" />
      <div className="absolute -top-20 -right-20 w-[480px] h-[480px] bg-accent/20 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute -bottom-32 -left-20 w-[420px] h-[420px] bg-emerald2/10 blur-[140px] rounded-full pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-6 md:px-10 grid lg:grid-cols-[1.2fr_1fr] gap-12 lg:gap-20 items-center">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass text-xs md:text-sm text-ink-100"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-emerald2 opacity-70 animate-ping" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald2" />
            </span>
            {profile.available
              ? "Open to senior frontend roles & freelance"
              : "Currently focused at EY GDS"}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="mt-6 font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold tracking-tight leading-[1.05]"
          >
            <span className="gradient-text">{profile.name}.</span>
            <br />
            <span className="text-white/90">Frontend that</span>{" "}
            <span className="text-white">just works.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="mt-6 max-w-xl text-base md:text-lg text-ink-300 leading-relaxed"
          >
            {profile.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-accent text-white font-medium hover:bg-accent-glow shadow-glow transition-all"
            >
              View my work
              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-0.5"
              />
            </a>
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl glass text-white hover:border-white/20 transition-all"
            >
              <Download size={18} />
              Download resume
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-ink-300"
          >
            <div className="flex items-center gap-2">
              <MapPin size={16} className="text-accent-soft" />
              {profile.location}
            </div>
            <a
              href={`mailto:${profile.email}`}
              className="flex items-center gap-2 hover:text-white transition-colors"
            >
              <Mail size={16} className="text-accent-soft" />
              {profile.email}
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 hover:text-white transition-colors"
            >
              <Github size={16} className="text-accent-soft" />
              GitHub
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 hover:text-white transition-colors"
            >
              <Linkedin size={16} className="text-accent-soft" />
              LinkedIn
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="relative justify-self-center lg:justify-self-end"
        >
          <div className="relative w-[260px] sm:w-[320px] md:w-[360px] aspect-[3/4]">
            <div className="absolute -inset-3 rounded-[28px] bg-gradient-to-br from-accent/50 via-fuchsia-500/30 to-emerald2/40 blur-2xl opacity-70" />
            <div className="relative h-full w-full rounded-[24px] overflow-hidden glass shadow-card noise">
              <img
                src={profile.photo}
                alt={profile.name}
                className="absolute inset-0 h-full w-full object-cover"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/10 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                <div>
                  <div className="text-xs font-mono uppercase tracking-widest text-accent-soft">
                    {profile.role.split("·")[1]?.trim() ?? "Engineer"}
                  </div>
                  <div className="text-white font-display text-lg leading-tight">
                    {profile.role.split("·")[0]?.trim()}
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full text-[10px] uppercase tracking-widest font-mono bg-emerald2/15 border border-emerald2/30 text-emerald2">
                  EY GDS
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.45 }}
        className="relative max-w-6xl mx-auto mt-16 md:mt-20 px-6 md:px-10"
      >
        <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-white/5 glass rounded-2xl overflow-hidden">
          {stats.map((s) => (
            <div key={s.label} className="px-6 py-5">
              <div className="font-display text-2xl md:text-3xl text-white">
                {s.value}
              </div>
              <div className="text-xs md:text-sm text-ink-300 mt-1">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
