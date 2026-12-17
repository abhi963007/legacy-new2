import { useEffect, useRef } from "react";
/* Ongoing projects: the section pins while you scroll and the project
   panels glide sideways; each photo un-zooms and its caption lifts in as
   the panel reaches the centre. Below 900px it falls back to stacked cards. */
function ProjectsHScroll({ label, title, script, items = [] }) {
  const sec = useRef(null),
    track = useRef(null),
    bar = useRef(null);
  useEffect(() => {
    let raf = 0;
    const run = () => {
      raf = 0;
      const s = sec.current,
        tr = track.current;
      if (!s || !tr) {
        return;
      }
      const wide = window.innerWidth >= 900;
      const vh = window.innerHeight;
      if (!wide) {
        tr.style.transform = ``;
        s.style.height = ``;
        tr.querySelectorAll(`.ph-panel`).forEach((p) =>
          p.style.setProperty(`--p`, `1`),
        );
        return;
      }
      const dist = Math.max(0, tr.scrollWidth - window.innerWidth);
      s.style.height = `${vh + dist}px`;
      const r = s.getBoundingClientRect();
      const prog = Math.min(1, Math.max(0, -r.top / Math.max(1, dist)));
      tr.style.transform = `translate3d(${-prog * dist}px,0,0)`;
      if (bar.current) {
        bar.current.style.transform = `scaleX(${prog})`;
      }
      const cx = window.innerWidth / 2;
      tr.querySelectorAll(`.ph-panel`).forEach((p) => {
        const b = p.getBoundingClientRect();
        const c = b.left + b.width / 2;
        const v = 1 - Math.min(1, Math.abs(c - cx) / (window.innerWidth * 0.9));
        p.style.setProperty(`--p`, v.toFixed(3));
      });
    };
    const req = () => {
      if (!raf) {
        raf = requestAnimationFrame(run);
      }
    };
    run();
    window.addEventListener(`scroll`, req, {
      passive: true,
    });
    window.addEventListener(`resize`, req);
    const imgs = track.current ? track.current.querySelectorAll(`img`) : [];
    imgs.forEach((i) => i.addEventListener(`load`, req));
    return () => {
      window.removeEventListener(`scroll`, req);
      window.removeEventListener(`resize`, req);
      cancelAnimationFrame(raf);
    };
  }, [items.length]);
  return (
    <section
      ref={sec}
      aria-label={title || `Ongoing projects`}
      className="ph-section"
    >
      <div className="ph-sticky">
        <div ref={track} className="ph-track">
          <div className="ph-intro">
            <p className="ph-label">{label}</p>
            <h2 className="ph-title">
              {title}
              {script ? <span className="ph-script">{script}</span> : null}
            </h2>
            <p className="ph-hint">Scroll to explore →</p>
          </div>
          {items.map((it, i) => (
            <article className="ph-panel" key={i}>
              <a href={it.href} className="ph-media">
                <img
                  src={it.imageSrc}
                  alt={it.imageAlt || it.name}
                  loading="lazy"
                />
                <span className="ph-badge">{it.badge}</span>
              </a>
              <div className="ph-info">
                <p className="ph-count">
                  <span>{String(i + 1).padStart(2, `0`)}</span>
                  {` / ${String(items.length).padStart(2, `0`)}`}
                </p>
                <h3 className="ph-name">{it.name}</h3>
                <p className="ph-loc">{it.location}</p>
                <p className="ph-desc">{it.description}</p>
                <dl className="ph-specs">
                  {(it.specs || []).map((s, k) => (
                    <div key={k}>
                      <dt>{s.label}</dt>
                      <dd>{s.value}</dd>
                    </div>
                  ))}
                </dl>
                <a href={it.href} className="ph-cta">
                  Explore →
                </a>
              </div>
            </article>
          ))}
        </div>
        <div className="ph-progress">
          <div ref={bar} className="ph-bar" />
        </div>
      </div>
    </section>
  );
}
export default ProjectsHScroll;
