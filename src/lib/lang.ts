/**
 * 한국어 / 영어 전환 스토어.
 * - 초기값: localStorage → 없으면 영어 (기본 언어)
 * - 바꾸면 <html lang>, 문서 제목 갱신, 선택 기억
 */
export type Lang = 'ko' | 'en';

const STORAGE_KEY = 'yj-lang-v2';
const TITLES: Record<Lang, string> = {
  ko: '한예준 — Full-Stack Developer',
  en: 'Yejun Han — Full-Stack Developer',
};

function readInitial(): Lang {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'ko' || saved === 'en') return saved;
  } catch {
    /* 사생활 보호 모드 등 */
  }
  return 'en';
}

let current: Lang = readInitial();
const listeners = new Set<() => void>();

function apply() {
  document.documentElement.lang = current;
  document.title = TITLES[current];
}
apply();

export const lang = {
  get: (): Lang => current,
  set(next: Lang) {
    if (next === current) return;
    current = next;
    apply();
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* 저장 실패해도 동작엔 문제 없음 */
    }
    listeners.forEach((fn) => fn());
  },
  toggle() {
    lang.set(current === 'ko' ? 'en' : 'ko');
  },
  subscribe(fn: () => void): () => void {
    listeners.add(fn);
    return () => listeners.delete(fn);
  },
};
