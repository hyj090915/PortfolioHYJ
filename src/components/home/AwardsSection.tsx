import { useProfile, useT } from '@/i18n';

export default function AwardsSection() {
  const p = useProfile();
  const t = useT();
  return (
    <section className="section" id="awards" aria-labelledby="awards-title">
      <h2 id="awards-title" className="section-title">{t.awards.title}</h2>
      <ol className="award-list">
        {p.awards.map(([date, title, result]) => (
          <li key={date + title}>
            <time>{date}</time>
            <span>{title}</span>
            <span className="award-result">{result}</span>
          </li>
        ))}
      </ol>
      <dl className="plain-table award-extra">
        <div>
          <dt>{t.awards.honors}</dt>
          <dd>{p.honors.map((h) => <p key={h}>{h}</p>)}</dd>
        </div>
        <div>
          <dt>{t.awards.certs}</dt>
          <dd>{p.certificates.map((c) => <p key={c}>{c}</p>)}</dd>
        </div>
      </dl>
    </section>
  );
}
