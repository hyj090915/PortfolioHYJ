import { useProfile, useT } from '@/i18n';

export default function AwardsSection() {
  const p = useProfile();
  const t = useT();
  return (
    <section className="section awards" id="awards" aria-labelledby="awards-title">
      <header className="section-head">
        <h2 id="awards-title">{t.awards.title}</h2>
        <p>{t.awards.sub}</p>
      </header>
      <ol className="award-list">
        {p.awards.map(([date, title, result]) => (
          <li key={date + title}>
            <time>{date}</time>
            <span className="award-title">{title}</span>
            <span className="award-result">{result}</span>
          </li>
        ))}
      </ol>
      <div className="award-extra">
        <div>
          <h3>{t.awards.honors}</h3>
          <ul>{p.honors.map((h) => <li key={h}>{h}</li>)}</ul>
        </div>
        <div>
          <h3>{t.awards.certs}</h3>
          <ul>{p.certificates.map((c) => <li key={c}>{c}</li>)}</ul>
        </div>
      </div>
    </section>
  );
}
