/** 프로젝트 상태 배지 (목록 · 상세 공통) */
export type ProjectStatus = 'live' | 'building' | 'shown';

export const PROJECT_STATUS: Record<string, ProjectStatus> = {
  'gbsw-dorm': 'live',
  newstory: 'building',
  'aware-ai': 'shown',
};

/** meta 의 기간 값에서 앞 연도만 */
export const startYear = (period: string | undefined) => period?.match(/\d{4}/)?.[0] ?? '';
