import { motion, useReducedMotion } from "motion/react";
import { CheckCircle2 } from "lucide-react";
import { bringItems } from "../data/checklists";

export function WhatToBringSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="section bring-section">
      <div className="container split-grid">
        <div className="section-heading align-left">
          <p className="eyebrow">What to Bring</p>
          <h2>Pack the familiar things. Willow handles the steady care.</h2>
          <p>
            These essentials help the team keep meals, medication, and comfort routines close
            to home.
          </p>
        </div>

        <ul className="checklist">
          {bringItems.map((item, index) => (
            <motion.li
              key={item}
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96 }}
              whileInView={shouldReduceMotion ? undefined : { opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.06, type: "spring", stiffness: 180, damping: 16 }}
            >
              <CheckCircle2 size={22} aria-hidden="true" />
              {item}
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
