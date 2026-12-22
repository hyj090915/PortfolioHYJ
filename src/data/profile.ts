import type { Lang } from '@/lib/lang';

/** [날짜, 대회·항목, 결과] */
export type Award = [date: string, title: string, result: string];

/** [제목, 설명] */
export type Practice = [title: string, body: string];

export interface Profile {
  name: string;
  role: string;
  /** 첫 화면 큰 제목 아래 한 줄 메타 */
  meta: string[];
  intro: string;
  email: string;
  links: readonly (readonly [label: string, href: string])[];
  /** 보안 · 개인정보 섹션 */
  trust: {
    kicker: string;
    title: string;
    story: string[];
    stat: [value: string, label: string][];
    practices: Practice[];
  };
  awards: Award[];
  honors: string[];
  certificates: string[];
  /** [분류, 스택 이름들] — TechStack 아이콘 이름과 맞춘다 */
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
    meta: ['Spring Boot', 'React', 'Flutter', 'Gyeongbuk Software Meister HS, 2025–2028'],
    intro: 'When I imagine something, I build it right away, put it in front of people, and keep running it. I work across Spring Boot servers, React web apps, and Flutter apps, and I care most about login, access control, and keeping user data safe.',
    email: 'hyj090915@gmail.com',
    links: LINKS,
    trust: {
      kicker: 'Security & privacy',
      title: 'I treat login and user data as the product, not an afterthought.',
      story: [
        'GBSW Dorm handles every student\'s points, schedules, and phone alerts, so a mistake there reaches real people.',
        'Early on, every account started with the same default password. Over 40 people were affected when someone abused it. I traced it with request logs, shared it with the school, and rebuilt how accounts start and how the server checks them.',
      ],
      stat: [['40+', 'people affected by one shared default password'], ['10', 'random characters in every new or reset password, sent by text']],
      practices: [
        ['Server-side account checks', 'After JWT auth, an account status filter blocks API access until the default password is changed. The frontend prompt alone could be skipped with dev tools.'],
        ['Random passwords by text', 'New and reset accounts get a random 10-character password sent to the owner\'s phone. If the text fails, the reset rolls back.'],
        ['Role-based access', '4 permission levels. Students only see their own records, and demo accounts can only read.'],
        ['Logs without secrets', 'Request logs record ID, IP, path, and status, never the request body, passwords, or tokens. They are kept for 90 days and capped at 2GB.'],
        ['Alerts users control', 'Before any push, the server checks which of 7 alert types the user turned off. Texts go only to students and parents, and only for approved results.'],
        ['Protection at the edge', 'Cloudflare hides the server IP and filters bots. nginx rate limits and fail2ban block repeated requests.'],
      ],
    },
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
    meta: ['Spring Boot', 'React', 'Flutter', '경북소프트웨어마이스터고 2025–2028'],
    intro: '상상한 게 있으면 바로 만들고, 사람들에게 내놓고, 계속 운영합니다. Spring Boot 서버, React 웹, Flutter 앱을 오가며 개발하고, 그중에서도 로그인, 권한, 사용자 데이터 보호를 가장 중요하게 생각합니다.',
    email: 'hyj090915@gmail.com',
    links: LINKS,
    trust: {
      kicker: '보안 · 개인정보',
      title: '로그인과 사용자 데이터를 기능의 일부가 아니라 서비스 그 자체로 다룹니다.',
      story: [
        'GBSW 기숙사는 전교생의 상벌점, 일정, 휴대폰 알림을 다룹니다. 여기서의 실수는 실제 사람에게 닿습니다.',
        '운영 초기에 모든 계정의 초기 비밀번호가 같았고, 이를 악용한 무단 사용으로 40명 이상이 피해를 입었습니다. 요청 로그로 원인을 추적해 학교에 공유했고, 계정이 시작되는 방식과 서버가 계정을 검사하는 방식을 다시 만들었습니다.',
      ],
      stat: [['40+', '같은 초기 비밀번호 하나로 피해를 입은 사람'], ['10', '새로 만들거나 초기화한 계정마다 문자로 보내는 랜덤 비밀번호 자릿수']],
      practices: [
        ['서버에서 계정 상태 검사', 'JWT 인증 다음에 계정 상태 필터를 두어, 초기 비밀번호를 바꾸기 전에는 API 접근을 막습니다. 프론트 모달만으로는 개발자도구로 우회할 수 있었습니다.'],
        ['랜덤 비밀번호 문자 발송', '계정을 만들거나 초기화하면 랜덤 10자리 비밀번호를 본인 번호로 보냅니다. 문자가 실패하면 초기화를 롤백합니다.'],
        ['역할별 권한', '4단계 권한을 나눴습니다. 학생은 자기 기록만 보고, 데모 계정은 조회만 할 수 있습니다.'],
        ['비밀값 없는 로그', '요청 로그에는 학번, IP, 경로, 상태코드만 남기고 요청 본문, 비밀번호, 토큰은 남기지 않습니다. 90일, 최대 2GB까지만 보관합니다.'],
        ['사용자가 고르는 알림', '푸시를 보내기 전에 사용자가 꺼 둔 알림 종류(7종)인지 먼저 확인합니다. 문자는 승인된 결과만 학생과 학부모에게 보냅니다.'],
        ['앞단에서 막기', 'Cloudflare로 서버 IP를 숨기고 봇을 거릅니다. nginx rate limit과 fail2ban으로 반복 요청을 차단합니다.'],
      ],
    },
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
