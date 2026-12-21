import { motion, useReducedMotion } from "motion/react";

const EASE = [0.25, 1, 0.5, 1];

/**
 * Compact location section (The Legacey): one band with a heading and the
 * nearby places in a single row, in place of four full-screen slides.
 */
export default function LocationCompact({ label, title, text, items = [], mapUrl, mapText = "Open in Google Maps" }) {
  const reduce = useReducedMotion();
  const rise = (delay = 0) => ({
    initial: reduce ? false : { opacity: 0, y: 28 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.4 },
    transition: { duration: 0.9, ease: EASE, delay },
  });
  return (
    <section className="loc-compact" aria-labelledby="loc-compact-title">
      <div className="loc-compact-wrap">
        <motion.div className="loc-compact-head" {...rise()}>
          {label && <p className="loc-compact-label">{label}</p>}
          <h2 id="loc-compact-title" className="loc-compact-title">
            {String(title).split(/(\*[^*]+\*)/).map((part, i) => /^\*.+\*$/.test(part) ? <em className="gold-em" key={i}>{part.replace(/\*/g, "")}</em> : part)}
          </h2>
          {text && <p className="loc-compact-text">{text}</p>}
        </motion.div>
        <ol className="loc-compact-list">
          {items.map((it, i) => (
            <motion.li key={it.title} className="loc-compact-item" {...rise(0.1 + i * 0.08)}>
              <span className="loc-compact-num">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="loc-compact-name">{it.title}</h3>
              <p className="loc-compact-note">{it.description}</p>
            </motion.li>
          ))}
        </ol>
        {mapUrl && (
          <motion.a className="loc-compact-map" href={mapUrl} target="_blank" rel="noopener" {...rise(0.4)}>
            {mapText} ↗
          </motion.a>
        )}
      </div>
    </section>
  );
}
