import { motion } from "framer-motion";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { Github, Linkedin } from "./BrandIcons";
import { profile } from "../data/portfolio";

export default function Contact() {
  const links = [
    {
      label: "Email",
      value: profile.email,
      href: `mailto:${profile.email}`,
      Icon: Mail,
    },
    {
      label: "Phone",
      value: profile.phone,
      href: `tel:${profile.phone.replace(/\s+/g, "")}`,
      Icon: Phone,
    },
    {
      label: "LinkedIn",
      value: "/in/paras-jain",
      href: profile.linkedin,
      Icon: Linkedin,
    },
    {
      label: "GitHub",
      value: "@parasjain",
      href: profile.github,
      Icon: Github,
    },
  ];

  return (
    <section id="contact" className="section relative">
      <div className="relative overflow-hidden rounded-3xl glass p-8 md:p-14">
        <div className="absolute -top-24 -right-24 w-[420px] h-[420px] bg-accent/30 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute -bottom-24 -left-10 w-[360px] h-[360px] bg-emerald2/20 blur-[120px] rounded-full pointer-events-none" />

        <div className="relative grid lg:grid-cols-[1.2fr_1fr] gap-10 items-start">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="eyebrow"
            >
              Get in touch
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.05 }}
              className="heading mt-3"
            >
              Have a product in mind?{" "}
              <span className="gradient-text">Let's build it.</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="subtle mt-4 max-w-lg"
            >
              I'm always open to interesting frontend, React Native or
              architecture conversations — full-time, contract or advisory.
              Reach me on any of the channels on the right.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="mt-7 flex flex-wrap gap-3"
            >
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-accent text-white font-medium hover:bg-accent-glow shadow-glow transition-all"
              >
                <Mail size={18} />
                {profile.email}
              </a>
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl glass text-white hover:border-white/20"
              >
                Resume
                <ArrowUpRight size={16} />
              </a>
            </motion.div>
          </div>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {links.map((l, i) => (
              <motion.li
                key={l.label}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
              >
                <a
                  href={l.href}
                  target={l.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="group flex items-center gap-4 p-4 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-accent/40 hover:bg-white/[0.06] transition-all"
                >
                  <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-accent/15 border border-accent/30 text-accent-soft group-hover:bg-accent group-hover:text-white transition-colors">
                    <l.Icon size={18} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs uppercase tracking-widest font-mono text-ink-300">
                      {l.label}
                    </span>
                    <span className="block text-white text-sm truncate">
                      {l.value}
                    </span>
                  </span>
                  <ArrowUpRight
                    size={16}
                    className="ml-auto text-ink-400 group-hover:text-white transition-colors"
                  />
                </a>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
