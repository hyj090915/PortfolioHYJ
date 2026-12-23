import { useEffect, useRef } from 'react';

/**
 * 배경: 등고선처럼 흐르는 가는 가로선.
 * - 커서가 지나가면 선이 부드럽게 비켜감 (선끼리 겹치거나 꺾이지 않게 연속 함수로 밀어냄)
 * - 스크롤하면 물결 위상이 따라 바뀜
 * - 화면 밀도(dpr)에 맞춰 그리고 곡선으로 이어서 계단·끊김 없음
 * - 움직임 줄이기 설정이면 한 번만 그리고 멈춤
 */
export default function Backdrop() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

    let w = 0, h = 0, dpr = 1, raf = 0;
    // 실제 커서 위치(target)와 화면에 쓰는 위치(cur)를 따로 둬서 부드럽게 따라가게
    const target = { x: -1e4, y: -1e4, on: 0 };
    const cur = { x: -1e4, y: -1e4, on: 0 };
    let scroll = window.scrollY, scrollCur = scroll;

    const resize = () => {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      draw(performance.now() / 1000);
    };

    const draw = (t: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const gap = w < 760 ? 30 : 36;
      const n = Math.ceil(h / gap) + 2;
      const sigma = Math.min(140, w * 0.18);          // 밀어내는 범위
      const push = gap * 0.9;                         // 최대 밀림 (선 간격보다 작게 → 안 겹침)
      const phase = scrollCur * 0.0016;
      const step = 12;
      ctx.lineWidth = 1;
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';

      for (let i = 0; i < n; i++) {
        const base = (i - 0.5) * gap;
        const pts: [number, number][] = [];
        let near = 0;
        for (let x = -step; x <= w + step; x += step) {
          let y = base
            + Math.sin(x * 0.0045 + t * 0.22 + i * 0.38 + phase) * 9
            + Math.sin(x * 0.011 - t * 0.13 + i * 0.9) * 3.5;
          const dx = x - cur.x, dy = y - cur.y;
          const g = Math.exp(-(dx * dx + dy * dy) / (2 * sigma * sigma));
          // 가우시안 미분 꼴: 커서 위/아래에서 방향이 자연스럽게 바뀌어 꺾임 없음
          y += push * cur.on * (dy / sigma) * Math.exp(0.5) * g;
          near = Math.max(near, g * cur.on);
          pts.push([x, y]);
        }
        // 중간점을 잇는 2차 곡선으로 매끈하게
        ctx.beginPath();
        ctx.moveTo(pts[0][0], pts[0][1]);
        for (let k = 1; k < pts.length - 1; k++) {
          const mx = (pts[k][0] + pts[k + 1][0]) / 2;
          const my = (pts[k][1] + pts[k + 1][1]) / 2;
          ctx.quadraticCurveTo(pts[k][0], pts[k][1], mx, my);
        }
        const last = pts[pts.length - 1];
        ctx.lineTo(last[0], last[1]);
        ctx.strokeStyle = `rgba(255,255,255,${(0.055 + near * 0.16).toFixed(3)})`;
        ctx.stroke();
      }
    };

    const tick = (now: number) => {
      cur.x += (target.x - cur.x) * 0.12;
      cur.y += (target.y - cur.y) * 0.12;
      cur.on += (target.on - cur.on) * 0.08;
      scrollCur += (scroll - scrollCur) * 0.15;
      draw(now / 1000);
      raf = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      if (cur.on < 0.01) { cur.x = e.clientX; cur.y = e.clientY; }
      target.x = e.clientX; target.y = e.clientY; target.on = 1;
    };
    const onLeave = () => { target.on = 0; };
    const onUp = (e: PointerEvent) => { if (e.pointerType !== 'mouse') onLeave(); };
    const onScroll = () => { scroll = window.scrollY; if (reduce) { scrollCur = scroll; draw(0); } };
    const onVis = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden && !reduce) raf = requestAnimationFrame(tick);
    };

    resize();
    addEventListener('resize', resize);
    addEventListener('scroll', onScroll, { passive: true });
    if (!reduce) {
      addEventListener('pointermove', onMove, { passive: true });
      document.documentElement.addEventListener('pointerleave', onLeave);
      addEventListener('pointerup', onUp);
      addEventListener('pointercancel', onUp);
      document.addEventListener('visibilitychange', onVis);
      raf = requestAnimationFrame(tick);
    }
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener('resize', resize);
      removeEventListener('scroll', onScroll);
      removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      removeEventListener('pointerup', onUp);
      removeEventListener('pointercancel', onUp);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  return <canvas className="backdrop" ref={ref} aria-hidden="true" />;
}
