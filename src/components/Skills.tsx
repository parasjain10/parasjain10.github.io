import { motion } from "framer-motion";
import Section from "./Section";
import { skillGroups } from "../data/portfolio";

const marqueeSkills = [
  "React",
  "Next.js",
  "TypeScript",
  "React Native",
  "Redux Toolkit",
  "GraphQL",
  "Apollo",
  "Tailwind",
  "Material UI",
  "Storybook",
  "Cypress",
  "Jest",
  "Jenkins",
  "Webpack",
  "Three.js",
  "Docker",
  "AWS",
  "Azure",
  "GCP",
];

export default function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Toolbox"
      title={
        <>
          The tech I use to{" "}
          <span className="gradient-text">ship great products</span>.
        </>
      }
      description="A modern frontend stack, plus the testing, tooling and cloud know-how to take ideas from prototype to production."
    >
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {skillGroups.map((group, i) => (
          <motion.div
            key={group.title}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.05 }}
            className="card"
          >
            <div className="eyebrow">{group.title}</div>
            <div className="mt-4 flex flex-wrap gap-2">
              {group.items.map((s) => (
                <span key={s} className="chip">
                  {s}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      <div className="relative mt-10 overflow-hidden rounded-2xl glass">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-ink-950 to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-ink-950 to-transparent z-10" />
        <div className="flex animate-marquee whitespace-nowrap py-4">
          {[...marqueeSkills, ...marqueeSkills].map((s, i) => (
            <span
              key={`${s}-${i}`}
              className="mx-6 font-display text-xl md:text-2xl text-ink-300 hover:text-white transition-colors"
            >
              {s}
              <span className="ml-6 text-accent">•</span>
            </span>
          ))}
        </div>
      </div>
    </Section>
  );
}
