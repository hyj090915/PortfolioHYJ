import { useEffect, useRef } from 'react';

/**
 * 배경: 고정된 점 격자. 스크롤하면 격자가 아주 천천히 따라 움직이고,
 * 화면 위쪽에서 은은한 빛이 스크롤 위치에 따라 옆으로 흐른다.
 * 움직임 줄이기 설정이면 멈춘 상태로 둔다.
 */
export default function Backdrop() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
      el.style.setProperty('--shift', `${(-y * 0.15).toFixed(1)}px`);
      el.style.setProperty('--glow', `${(15 + (y / max) * 70).toFixed(1)}%`);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll);
    return () => {
      removeEventListener('scroll', onScroll);
      removeEventListener('resize', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);
  return <div className="backdrop" ref={ref} aria-hidden="true" />;
}
