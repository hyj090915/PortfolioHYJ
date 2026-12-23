import { useProfile, useT } from '@/i18n';

/** 첫 화면: 이름 · 소개 · 버튼 + 오른쪽에 짧은 이력 */
export default function Billboard() {
  const p = useProfile();
  const t = useT();
  return (
    <section className="billboard" aria-labelledby="billboard-title">
      <div className="billboard-main">
        <p className="eyebrow">{p.role}</p>
        <h1 id="billboard-title" className="billboard-title">{p.name}</h1>
        <p className="billboard-intro">{p.intro}</p>
        <a href="#work" className="btn btn-primary">{t.hero.primary}</a>
      </div>
      <dl className="billboard-cv">
        {p.cv.map(([k, v]) => (
          <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
        ))}
      </dl>
    </section>
  );
}
