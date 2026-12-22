import type { Lang } from '@/lib/lang';

export interface Profile {
  name: string;
  role: string;
  /** [첫 줄, 둘째 줄 앞부분, 둘째 줄 강조] */
  headline: readonly [string, string, string];
  intro: string;
  email: string;
  links: readonly (readonly [label: string, href: string])[];
}

const LINKS = [
  ['GitHub', 'https://github.com/hyj090915'],
  ['Blog', 'https://hyj090915.tistory.com/'],
  ['LinkedIn', 'https://www.linkedin.com/in/hyj090915/'],
] as const;

/** 첫 화면 · 연락처에 쓰는 개인 정보 */
export const PROFILES: Record<Lang, Profile> = {
  ko: {
    name: '한예준',
    role: 'Full-Stack Developer · Spring 중심',
    headline: ['막히면 돌아가지 않고', '새로 익혀서 ', '뚫습니다.'],
    intro: 'Spring Boot로 시작해 필요할 때마다 Flutter, FastAPI를 익혀 실제 서비스에 붙이고, 배포부터 운영 중 생긴 문제까지 직접 해결하는 개발자.',
    email: 'hyj090915@gmail.com',
    links: LINKS,
  },
  en: {
    name: 'Yejun Han',
    role: 'Full-Stack Developer · Spring Boot',
    headline: ['When I hit a wall,', 'I learn what it ', 'takes.'],
    intro: 'I build on Spring Boot and pick up what each project needs, like Flutter for mobile and FastAPI for AI services. I deploy my own work and handle the issues that come up in production.',
    email: 'hyj090915@gmail.com',
    links: LINKS,
  },
};
