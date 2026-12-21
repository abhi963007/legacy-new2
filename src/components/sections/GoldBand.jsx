export default function GoldBand({ items = [] }) {
  const row = [...items, ...items];
  return (
    <div className="gold-band" aria-label="Project highlights">
      <div className="gold-band-track">
        {[0, 1].map((n) => (
          <ul className="gold-band-row" aria-hidden={n === 1 ? true : undefined} key={n}>
            {row.map((t, i) => (
              <li key={i}>{t}<span aria-hidden="true">◆</span></li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
