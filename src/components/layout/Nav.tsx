import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useT } from '@/i18n';
import LangToggle from './LangToggle';

/** 위에선 투명, 스크롤하면 단색으로 바뀌는 상단 바 */
export default function Nav() {
  const t = useT();
  const { pathname } = useLocation();
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // 홈에선 같은 페이지 앵커, 상세에선 홈의 섹션으로
  const to = (id: string) => (pathname === '/' ? `#${id}` : `/#${id}`);

  return (
    <header className={solid ? 'nav solid' : 'nav'}>
      <Link to="/" className="brand" aria-label={t.nav.home}>
        YEJUN<span>.</span>
      </Link>
      <nav aria-label="Primary">
        <ul>
          <li><Link to={to('work')}>{t.nav.work}</Link></li>
          <li><Link to={to('security')}>{t.nav.security}</Link></li>
          <li><Link to={to('awards')}>{t.nav.awards}</Link></li>
          <li><Link to={to('contact')}>{t.nav.contact}</Link></li>
        </ul>
      </nav>
      <LangToggle />
    </header>
  );
}
