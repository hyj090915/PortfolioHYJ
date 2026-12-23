import type { Lang } from '@/lib/lang';

/** [날짜, 대회·항목, 결과] */
export type Award = [date: string, title: string, result: string];

export interface Profile {
  name: string;
  role: string;
  /** 이름 밑 한 줄 (가장 크게) */
  headline: string;
  /** 한 줄 밑 짧은 문장들 */
  points: string[];
  email: string;
  links: readonly (readonly [label: string, href: string])[];
  awards: Award[];
  honors: string[];
  certificates: string[];
  /** [분류, 스택 이름들] */
  stack: [group: string, items: string[]][];
}

const LINKS = [
  ['GitHub', 'https://github.com/hyj090915'],
  ['Blog', 'https://hyj090915.tistory.com/'],
  ['LinkedIn', 'https://www.linkedin.com/in/hyj090915/'],
] as const;

const STACK_ITEMS = {
  backend: ['Java', 'Spring Boot', 'Python', 'FastAPI'],
  frontend: ['TypeScript', 'React'],
  mobile: ['Flutter', 'Firebase'],
  data: ['MySQL', 'PostgreSQL'],
  infra: ['AWS EC2', 'Nginx', 'Cloudflare', 'GitHub Actions'],
};

export const PROFILES: Record<Lang, Profile> = {
  en: {
    name: 'Yejun Han',
    role: 'Full-Stack Developer · Spring Boot',
    headline: 'I build what I imagine, ship it, and keep it running.',
    points: [
      'From Spring Boot servers to React web and Flutter apps, I build the whole service myself.',
      'What I care about most is login, access control, and keeping user data safe.',
    ],
    email: 'hyj090915@gmail.com',
    links: LINKS,
    awards: [
      ['2026.07', 'Gyeongbuk SWgo Hackathon', 'Association President\'s Award'],
      ['2026.07', 'GBSW 2026 Capstone', 'Bronze (3rd)'],
      ['2026.07', 'School Algorithm Contest', 'Bronze (3rd)'],
      ['2026.07', 'Gyeongbuk SWgo Tech Training', 'VIP (1st)'],
      ['2026.04', 'IT Coding Invention Idea Contest', 'Honorable Mention (3rd)'],
      ['2026.03', 'School Winter Project Contest', 'Top Prize (1st)'],
      ['2025.09', 'GBSW Softwave Contest', 'Bronze (3rd)'],
    ],
    honors: [
      'Academic Excellence Awards, 2025–2026: Math 1, Object-Oriented Programming 1, Computer Systems 1, Backend 2',
      'School Commendation for good deeds · Scholarships from Song Aewon Foundation, Ministry of Justice, and Dream Ladder',
    ],
    certificates: ['ITQ Hangul PowerPoint (2025.02)', 'ITQ Hangul Excel (2025.01)'],
    stack: [
      ['Backend', STACK_ITEMS.backend],
      ['Frontend', STACK_ITEMS.frontend],
      ['Mobile', STACK_ITEMS.mobile],
      ['Database', STACK_ITEMS.data],
      ['Infra', STACK_ITEMS.infra],
    ],
  },
  ko: {
    name: '한예준',
    role: 'Full-Stack Developer · Spring Boot',
    headline: '상상한 건 바로 만들고, 내놓고, 끝까지 운영합니다.',
    points: [
      'Spring Boot 서버부터 React 웹, Flutter 앱까지 서비스 전체를 직접 만듭니다.',
      '그중 가장 신경 쓰는 건 로그인, 권한, 사용자 데이터 보호입니다.',
    ],
    email: 'hyj090915@gmail.com',
    links: LINKS,
    awards: [
      ['2026.07', '경북 SWgo 해커톤', '협회장상'],
      ['2026.07', 'GBSW 2026 캡스톤', '동상 (3위)'],
      ['2026.07', '교내 알고리즘대회', '동상 (3위)'],
      ['2026.07', '경북 SWgo 기술연수', 'VIP (1위)'],
      ['2026.04', 'IT코딩 발명 아이디어 경연대회', '장려상 (3위)'],
      ['2026.03', '교내 동계방학 프로젝트 대회', '최우수상 (1위)'],
      ['2025.09', 'GBSW 소프트웨이브 대회', '동상 (3위)'],
    ],
    honors: [
      '교내 성적우수상 2025~2026: 수학1 · 객체지향프로그래밍1 · 컴퓨터시스템일반1 · 백엔드2',
      '교내 표창장(선행부문) · 장학증서(송애원장학회 · 법무부 · 꿈사다리)',
    ],
    certificates: ['ITQ 한글파워포인트 (2025.02)', 'ITQ 한글엑셀 (2025.01)'],
    stack: [
      ['Backend', STACK_ITEMS.backend],
      ['Frontend', STACK_ITEMS.frontend],
      ['Mobile', STACK_ITEMS.mobile],
      ['Database', STACK_ITEMS.data],
      ['Infra', STACK_ITEMS.infra],
    ],
  },
};
