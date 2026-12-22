import { useProfile, useT } from '@/i18n';

export default function Hero() {
  const PROFILE = useProfile();
  const t = useT();
  const [line1, line2, accent] = PROFILE.headline;
  return (
    <section className="hero" id="top">
      <div className="eyebrow">{PROFILE.role}</div>
      <h1>
        <span className="line"><span>{line1}</span></span>
        <span className="line"><span>{line2}<em>{accent}</em></span></span>
      </h1>
      <p className="sub"><b>{PROFILE.name}</b> — {PROFILE.intro}</p>
      <div className="hero-actions mobile-only">
        <a href="#projects" className="hero-project-link">{t.hero.browse} <span aria-hidden="true">↘</span></a>
        <span className="hero-personal-note">{t.hero.note}</span>
      </div>
      <div className="mobile-world-stage mobile-only" />
      <div className="hero-bottom mobile-only">
        <span>{t.hero.bottom}</span>
        <a href="#projects" aria-label={t.hero.scrollLabel}><span aria-hidden="true">↓</span></a>
      </div>
      <div className="scroll-hint"><i />SCROLL</div>
    </section>
  );
}
