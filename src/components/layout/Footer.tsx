import { useT } from '@/i18n';

export default function Footer() {
  const t = useT();
  return <footer className="footer">{t.footer}</footer>;
}
