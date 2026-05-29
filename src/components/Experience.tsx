import { motion } from "framer-motion";
import { Briefcase, MapPin } from "lucide-react";
import Section from "./Section";
import { experiences } from "../data/portfolio";

export default function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Experience"
      title={
        <>
          A track record of <span className="gradient-text">shipping</span> at
          scale.
        </>
      }
      description="From a B2B agricultural marketplace to internal products at one of the Big Four — here's where I've spent my craft."
    >
      <div className="relative">
        <div className="absolute left-4 md:left-6 top-0 bottom-0 w-px bg-gradient-to-b from-accent/40 via-white/10 to-transparent" />
        <ul className="space-y-8">
          {experiences.map((exp, i) => (
            <motion.li
              key={exp.company}
              initial={{ opacity: 0, x: 14 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="relative pl-12 md:pl-16"
            >
              <span className="absolute left-2 md:left-4 top-2 inline-flex items-center justify-center w-5 h-5 rounded-full bg-accent shadow-glow ring-4 ring-ink-950">
                <Briefcase size={10} className="text-white" />
              </span>

              <div className="card">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2">
                  <div>
                    <h3 className="font-display text-xl text-white">
                      {exp.role}
                    </h3>
                    <p className="text-accent-soft font-medium">
                      {exp.company}
                    </p>
                  </div>
                  <div className="flex flex-col md:items-end gap-1 text-sm">
                    <span className="inline-flex items-center gap-1.5 text-ink-300">
                      <MapPin size={14} />
                      {exp.location}
                    </span>
                    <span className="text-ink-400 font-mono text-xs">
                      {exp.period}
                      {exp.current && (
                        <span className="ml-2 px-2 py-0.5 rounded-full text-[10px] bg-emerald2/15 text-emerald2 border border-emerald2/30">
                          Current
                        </span>
                      )}
                    </span>
                  </div>
                </div>

                <ul className="mt-5 space-y-2.5">
                  {exp.highlights.map((h) => (
                    <li
                      key={h}
                      className="relative pl-5 text-ink-200 text-sm md:text-[15px] leading-relaxed"
                    >
                      <span className="absolute left-0 top-2 w-1.5 h-1.5 rounded-full bg-accent" />
                      {h}
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2">
                  {exp.tech.map((t) => (
                    <span key={t} className="chip">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
