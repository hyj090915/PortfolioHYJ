import { useProfile, useT } from '@/i18n';

/** 첫 화면: 역할 · 이름 · 한 줄 · 짧은 문장 · 버튼 */
export default function Billboard() {
  const p = useProfile();
  const t = useT();
  return (
    <section className="billboard" aria-labelledby="billboard-title">
      <p className="eyebrow">{p.role}</p>
      <h1 id="billboard-title" className="billboard-title">{p.name}</h1>
      <p className="billboard-headline">{p.headline}</p>
      <div className="billboard-points">
        {p.points.map((x) => <p key={x}>{x}</p>)}
      </div>
      <a href="#work" className="btn btn-primary">{t.hero.primary}</a>
    </section>
  );
}
