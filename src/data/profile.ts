import type { Lang } from '@/lib/lang';

/** [날짜, 대회·항목, 결과] */
export type Award = [date: string, title: string, result: string];

export interface Profile {
  name: string;
  role: string;
  intro: string;
  /** 첫 화면 이름 옆 짧은 이력 [항목, 내용] */
  cv: [label: string, value: string][];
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
    intro: 'When I imagine something, I build it right away, put it in front of people, and keep running it. I work across Spring Boot servers, React web apps, and Flutter apps, and I care most about login, access control, and keeping user data safe.',
    cv: [
      ['School', 'Gyeongbuk Software Meister High School, Software Development (2025–2028)'],
      ['Club', 'Co-founded A-END, an AI + backend study club'],
      ['Roles', 'Dormitory president · Head of the school band'],
      ['Organizing', 'Ieum Conference, a student speaker series · APC Hackathon'],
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
    intro: '상상한 게 있으면 바로 만들고, 사람들에게 내놓고, 계속 운영합니다. Spring Boot 서버, React 웹, Flutter 앱을 오가며 개발하고, 그중에서도 로그인, 권한, 사용자 데이터 보호를 가장 중요하게 생각합니다.',
    cv: [
      ['학교', '경북소프트웨어마이스터고 소프트웨어개발과 (2025~2028)'],
      ['동아리', 'A-END (AI + 백엔드) 공동 창설'],
      ['교내 역할', '기숙사 회장 · 밴드부 부장'],
      ['행사 운영', '이음컨퍼런스 (교내 연사 컨퍼런스) · APC 해커톤'],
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
