import { Link } from 'react-router-dom';
import { useProfile, useT } from '@/i18n';

/** 첫 화면: 왼쪽은 소개, 뒤로는 운영 중인 서비스 화면이 깔린다 */
export default function Billboard() {
  const p = useProfile();
  const t = useT();
  return (
    <section className="billboard" aria-labelledby="billboard-title">
      <div className="billboard-art" aria-hidden="true">
        <img src="/projects/gbsw-dorm/screens/02-notices.webp" alt="" />
      </div>
      <div className="billboard-body">
        <p className="eyebrow">{p.role}</p>
        <h1 id="billboard-title" className="billboard-title">{p.name}</h1>
        <ul className="meta-line">
          {p.meta.map((m) => <li key={m}>{m}</li>)}
        </ul>
        <p className="billboard-intro">{p.intro}</p>
        <div className="billboard-actions">
          <Link to="/projects/gbsw-dorm" className="btn btn-primary" aria-label={t.hero.primaryLabel}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l12-7.5z" /></svg>
            {t.hero.primary}
          </Link>
          <a href="#work" className="btn btn-secondary">{t.hero.secondary}</a>
        </div>
        <p className="billboard-featured">
          <span className="tag tag-live">{t.status.live}</span>
          <strong>{t.hero.featuredTitle}</strong>
          <span>{t.hero.featuredBody}</span>
        </p>
      </div>
    </section>
  );
}
