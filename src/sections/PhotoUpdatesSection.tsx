import { Camera, CheckCheck } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { photoMessages } from "../data/site";

export function PhotoUpdatesSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="updates" className="section photo-section">
      <div className="container split-grid">
        <div className="phone-stage" aria-label="Daily update phone mockup">
          <div className="phone-frame">
            <div className="phone-top" />
            <div className="phone-photo">
              <img
                src="https://images.unsplash.com/photo-1561037404-61cd46aa615b?auto=format&fit=crop&w=700&q=80"
                alt="A dog resting calmly on soft bedding."
              />
            </div>
            <div className="message-stack">
              {photoMessages.map((message, index) => (
                <motion.div
                  className="message-bubble"
                  key={message}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                  whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.4, type: "spring", stiffness: 120, damping: 16 }}
                >
                  {message}
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        <div className="section-heading align-left">
          <p className="eyebrow">Photo Updates</p>
          <h2>The update is not generic. It is about your pet.</h2>
          <p>
            Willow sends short, specific daily messages with a photo, so owners can see
            breakfast, rest, play, and bedtime moments instead of wondering.
          </p>
          <div className="feature-list">
            <p>
              <Camera size={20} aria-hidden="true" />
              Real daily photo snippets from the care routine
            </p>
            <p>
              <CheckCheck size={20} aria-hidden="true" />
              Calm, honest notes when a pet needs extra settling time
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
