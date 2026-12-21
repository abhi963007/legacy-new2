import { motion, useReducedMotion } from "motion/react";
import { renderEm } from "../../lib/emText";

const EASE = [0.25, 1, 0.5, 1];

/**
 * Amenities (home): centred heading, then two clubhouse cards side by side.
 * Hovering (or focusing / tapping) a card reveals a short list of its details.
 */
export default function ClubhouseCards({ label, title, script, clubhouses = [] }) {
  const reduce = useReducedMotion();
  const rise = (delay = 0) => ({
    initial: reduce ? false : { opacity: 0, y: 28 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.3 },
    transition: { duration: 0.9, ease: EASE, delay },
  });
  return (
    <section className="chc" aria-labelledby="chc-title">
      <motion.div className="chc-head" {...rise()}>
        {label && <p className="chc-label">{label}</p>}
        <h2 id="chc-title" className="chc-title">{renderEm(title)}</h2>
        {script && <p className="chc-script">{script}</p>}
      </motion.div>
      <div className="chc-grid">
        {clubhouses.map((c, i) => (
          <motion.article key={c.name} className="chc-card" tabIndex={0} {...rise(0.12 + i * 0.1)}>
            <div className="chc-media">
              <img src={c.imageSrc} alt={c.imageAlt || c.name} loading="lazy" decoding="async" />
              <span className="chc-num">{String(i + 1).padStart(2, "0")}</span>
              <div className="chc-overlay">
                <h3 className="chc-name">{c.name}</h3>
                <p className="chc-tag">{c.tagline}</p>
                <ul className="chc-details">
                  {c.details.map((d) => <li key={d}>{d}</li>)}
                </ul>
              </div>
            </div>
            <a href={c.href || "#footer"} className="chc-cta">Explore <span aria-hidden="true">→</span></a>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
