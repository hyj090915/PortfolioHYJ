import { useProfile, useT } from '@/i18n';

export default function ContactSection() {
  const p = useProfile();
  const t = useT();
  return (
    <section className="section contact" id="contact" aria-labelledby="contact-title">
      <h2 id="contact-title" className="contact-title">{t.contact.title}</h2>
      <a className="btn btn-primary" href={`mailto:${p.email}`}>{p.email}</a>
      <p className="contact-links">
        {p.links.map(([label, href]) => (
          <a key={label} href={href} target="_blank" rel="noreferrer">{label}</a>
        ))}
      </p>
    </section>
  );
}
