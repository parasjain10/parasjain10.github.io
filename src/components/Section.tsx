import { motion } from "framer-motion";
import type { ReactNode } from "react";

type Props = {
  id: string;
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  children: ReactNode;
};

export default function Section({
  id,
  eyebrow,
  title,
  description,
  children,
}: Props) {
  return (
    <section id={id} className="section relative">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
        className="max-w-3xl"
      >
        <span className="eyebrow">{eyebrow}</span>
        <h2 className="heading mt-3">{title}</h2>
        {description && (
          <p className="subtle mt-4 text-base md:text-lg">{description}</p>
        )}
      </motion.div>

      <div className="mt-12 md:mt-16">{children}</div>
    </section>
  );
}
