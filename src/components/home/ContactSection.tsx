import { useProfile, useT } from '@/i18n';

export default function ContactSection() {
  const p = useProfile();
  const t = useT();
  return (
    <section className="section contact" id="contact" aria-labelledby="contact-title">
      <p className="kicker">{t.contact.kicker}</p>
      <h2 id="contact-title">{t.contact.title}</h2>
      <p className="contact-body">{t.contact.body}</p>
      <div className="contact-actions">
        <a className="btn btn-primary" href={`mailto:${p.email}`}>{p.email}</a>
        {p.links.map(([label, href]) => (
          <a key={label} className="btn btn-secondary" href={href} target="_blank" rel="noreferrer">{label}</a>
        ))}
      </div>
    </section>
  );
}
