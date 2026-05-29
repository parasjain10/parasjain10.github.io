import { motion } from "framer-motion";
import { Award, BadgeCheck, HeartHandshake } from "lucide-react";
import Section from "./Section";
import { awards, certifications, volunteering } from "../data/portfolio";

export default function Awards() {
  return (
    <Section
      id="awards"
      eyebrow="Recognition"
      title={
        <>
          Awards, certifications &{" "}
          <span className="gradient-text">community</span>.
        </>
      }
      description="A few moments that have shaped the way I work — and the people I've worked alongside."
    >
      <div className="grid lg:grid-cols-[1.4fr_1fr] gap-5">
        <div className="card">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-accent/15 border border-accent/30 text-accent-soft">
              <Award size={18} />
            </span>
            <h3 className="font-display text-xl text-white">Awards</h3>
          </div>

          <ul className="mt-6 space-y-4">
            {awards.map((a, i) => (
              <motion.li
                key={`${a.year}-${a.title}`}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="flex items-start justify-between gap-4 pb-4 border-b border-white/5 last:border-none last:pb-0"
              >
                <div>
                  <div className="text-white font-medium">{a.title}</div>
                  <div className="text-ink-300 text-sm">{a.org}</div>
                </div>
                <span className="text-xs font-mono text-accent-soft whitespace-nowrap pt-1">
                  {a.year}
                </span>
              </motion.li>
            ))}
          </ul>
        </div>

        <div className="space-y-5">
          <div className="card">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-emerald2/15 border border-emerald2/30 text-emerald2">
                <BadgeCheck size={18} />
              </span>
              <h3 className="font-display text-xl text-white">Certifications</h3>
            </div>
            <ul className="mt-5 space-y-3">
              {certifications.map((c) => (
                <li key={c.title}>
                  <div className="text-white font-medium">{c.title}</div>
                  <div className="text-ink-300 text-sm">{c.org}</div>
                </li>
              ))}
            </ul>
          </div>

          <div className="card">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-rose-400/15 border border-rose-400/30 text-rose-300">
                <HeartHandshake size={18} />
              </span>
              <h3 className="font-display text-xl text-white">Volunteering</h3>
            </div>
            <div className="mt-4">
              <div className="text-white font-medium">{volunteering.org}</div>
              <p className="text-ink-300 text-sm mt-1">
                {volunteering.description}
              </p>
              <div className="mt-2 text-xs font-mono text-accent-soft">
                {volunteering.period}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
