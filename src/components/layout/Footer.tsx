import { useProfile, useT } from '@/i18n';

export default function Footer() {
  const t = useT();
  const p = useProfile();
  return (
    <footer className="footer">
      <span>{t.footer}</span>
      <span className="footer-links">
        {p.links.map(([label, href]) => (
          <a key={label} href={href} target="_blank" rel="noreferrer">{label}</a>
        ))}
      </span>
    </footer>
  );
}
