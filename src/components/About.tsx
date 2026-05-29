import { motion } from "framer-motion";
import { Code2, Layers, Rocket, Sparkles } from "lucide-react";
import Section from "./Section";
import { education } from "../data/portfolio";

const pillars = [
  {
    icon: Code2,
    title: "Frontend craft",
    body: "Idiomatic React, TypeScript and modern CSS — components that are accessible, performant and a joy to work with.",
  },
  {
    icon: Layers,
    title: "Scalable architecture",
    body: "Micro frontends, design systems and clean state management with Redux Toolkit, GraphQL & Apollo Client.",
  },
  {
    icon: Rocket,
    title: "Mobile delivery",
    body: "Shipping production React Native apps end-to-end — Android & iOS builds, signing, releases and analytics.",
  },
  {
    icon: Sparkles,
    title: "Quality first",
    body: "Cypress, Jest and SonarQube baked in — so every feature ships with confidence and stays maintainable.",
  },
];

export default function About() {
  return (
    <Section
      id="about"
      eyebrow="About"
      title={
        <>
          Frontend engineer focused on{" "}
          <span className="gradient-text">scale, quality and delight</span>.
        </>
      }
      description="I'm a Software Engineer III at EY GDS with 4+ years of experience building enterprise web and mobile products. I love turning complex requirements into clean, intuitive interfaces — and shipping them with the rigor of a real product team."
    >
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {pillars.map((p, i) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.06 }}
            className="card group"
          >
            <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-accent/15 border border-accent/30 text-accent-soft group-hover:bg-accent/25 transition-colors">
              <p.icon size={20} />
            </div>
            <h3 className="mt-5 font-display text-lg text-white">{p.title}</h3>
            <p className="mt-2 text-sm text-ink-300 leading-relaxed">
              {p.body}
            </p>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="mt-8 card flex flex-col md:flex-row md:items-center md:justify-between gap-4"
      >
        <div>
          <div className="eyebrow">Education</div>
          <h3 className="mt-2 font-display text-xl text-white">
            {education.degree}
          </h3>
          <p className="text-ink-300 mt-1">
            {education.school} · {education.period}
          </p>
        </div>
        <div className="md:text-right">
          <div className="font-display text-3xl text-white">
            {education.score.split(" ")[1]}
          </div>
          <div className="text-xs text-ink-300 font-mono uppercase tracking-widest">
            CGPA (out of 10)
          </div>
        </div>
      </motion.div>
    </Section>
  );
}
