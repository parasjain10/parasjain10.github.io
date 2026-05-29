import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Section from "./Section";
import { projects } from "../data/portfolio";

export default function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Selected work"
      title={
        <>
          Projects I've{" "}
          <span className="gradient-text">designed, built and shipped</span>.
        </>
      }
      description="A snapshot of recent products spanning enterprise web, micro-frontend platforms and cross-platform mobile."
    >
      <div className="grid md:grid-cols-2 gap-5 md:gap-6">
        {projects.map((p, i) => (
          <motion.article
            key={p.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55, delay: i * 0.06 }}
            className="group relative card overflow-hidden"
          >
            <div
              className={`absolute -top-24 -right-24 w-64 h-64 rounded-full bg-gradient-to-br ${p.accent} blur-3xl opacity-60 group-hover:opacity-90 transition-opacity`}
            />
            <div className="relative">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-display text-xl md:text-2xl text-white">
                    {p.name}
                  </h3>
                  <p className="text-accent-soft text-sm mt-1">{p.blurb}</p>
                </div>
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/5 border border-white/10 text-ink-100 group-hover:bg-accent group-hover:text-white transition-all">
                  <ArrowUpRight size={16} />
                </span>
              </div>

              <p className="mt-4 text-ink-200 text-sm md:text-[15px] leading-relaxed">
                {p.description}
              </p>

              <ul className="mt-5 space-y-1.5">
                {p.highlights.map((h) => (
                  <li
                    key={h}
                    className="text-sm text-ink-300 flex items-center gap-2"
                  >
                    <span className="inline-block w-1 h-1 rounded-full bg-accent" />
                    {h}
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-2">
                {p.tech.map((t) => (
                  <span key={t} className="chip">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}
