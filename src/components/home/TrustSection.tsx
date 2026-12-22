import { useProfile } from '@/i18n';

/** 보안 · 개인정보: 실제 사고 → 바꾼 것들 */
export default function TrustSection() {
  const { trust } = useProfile();
  return (
    <section className="section trust" id="security" aria-labelledby="trust-title">
      <div className="trust-lead">
        <p className="kicker">{trust.kicker}</p>
        <h2 id="trust-title">{trust.title}</h2>
        {trust.story.map((s) => <p key={s} className="trust-story">{s}</p>)}
        <dl className="trust-stats">
          {trust.stat.map(([v, l]) => (
            <div key={v}><dt>{v}</dt><dd>{l}</dd></div>
          ))}
        </dl>
      </div>
      <ol className="trust-list">
        {trust.practices.map(([title, body], i) => (
          <li key={title}>
            <span className="trust-no">{String(i + 1).padStart(2, '0')}</span>
            <div>
              <h3>{title}</h3>
              <p>{body}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
