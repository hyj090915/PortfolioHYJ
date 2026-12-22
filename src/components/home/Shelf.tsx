import { useRef } from 'react';
import type { ReactNode } from 'react';
import { useT } from '@/i18n';

interface Props {
  id?: string;
  title: string;
  sub?: string;
  variant?: 'wide' | 'tall' | 'small';
  children: ReactNode;
}

/** 가로로 넘기는 줄. 데스크톱은 양옆 버튼, 모바일은 손가락으로 */
export default function Shelf({ id, title, sub, variant = 'wide', children }: Props) {
  const t = useT();
  const track = useRef<HTMLDivElement>(null);
  const move = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: 'smooth' });
  };
  return (
    <section className={`shelf shelf-${variant}`} id={id} aria-label={title}>
      <header className="shelf-head">
        <h2>{title}</h2>
        {sub && <p>{sub}</p>}
      </header>
      <div className="shelf-frame">
        <button type="button" className="shelf-arrow prev" aria-label={t.rows.prev} onClick={() => move(-1)}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
        </button>
        <div className="shelf-track" ref={track}>{children}</div>
        <button type="button" className="shelf-arrow next" aria-label={t.rows.next} onClick={() => move(1)}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
        </button>
      </div>
    </section>
  );
}
