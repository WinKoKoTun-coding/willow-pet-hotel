import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { timelineItems } from "../data/timeline";

export function TimelineSection() {
  const ref = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 65%", "end 65%"],
  });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="routine" ref={ref} className="section timeline-section">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">A Day at Willow</p>
          <h2>Small routines make big feelings easier.</h2>
          <p>
            The day is structured around steady care, quiet rest, and specific updates that
            help owners feel close from anywhere.
          </p>
        </div>

        <div className="timeline-wrap">
          <div className="timeline-base" aria-hidden="true" />
          <motion.div
            className="timeline-progress"
            style={{ scaleY: shouldReduceMotion ? 1 : scaleY }}
            aria-hidden="true"
          />
          <div className="timeline-list">
            {timelineItems.map((item, index) => (
              <motion.article
                className="timeline-card"
                key={item.time}
                initial={shouldReduceMotion ? false : { opacity: 0, x: -14 }}
                whileInView={shouldReduceMotion ? undefined : { opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.45 }}
                transition={{ type: "spring", stiffness: 130, damping: 18, delay: index * 0.03 }}
              >
                <span className="timeline-dot" aria-hidden="true" />
                <time>{item.time}</time>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
