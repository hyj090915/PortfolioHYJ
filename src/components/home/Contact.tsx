import { useProfile, useT } from '@/i18n';

export default function Contact() {
  const PROFILE = useProfile();
  const t = useT();
  return (
    <section className="contact" id="contact">
      <div className="contact-kicker mobile-only">NEXT CHAPTER</div>
      <h2>{t.contact.titleTop}<br /><em>{t.contact.titleEm}</em></h2>
      <p className="contact-intro mobile-only">{t.contact.introTop}<br />{t.contact.introBottom}</p>
      <div className="links">
        <a className="btn primary" href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
        {PROFILE.links.map(([label, href]) => (
          <a key={label} className="btn ghost" href={href} target="_blank" rel="noreferrer">{label}</a>
        ))}
      </div>
      <div className="mobile-world-stage mobile-only" />
      <footer className="contact-footer mobile-only">
        <span>{t.contact.footer}</span>
        <a href="#top" aria-label={t.contact.topLabel}>Back to top <span aria-hidden="true">↑</span></a>
      </footer>
    </section>
  );
}
