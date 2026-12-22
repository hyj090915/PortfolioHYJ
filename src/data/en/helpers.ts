import type { Architecture, ArchNode, Project, ProjectScreen } from '@/types/project';
import { PROJECTS } from '@/data/projects';

/** 한국어 원본 (좌표 · 링크 · 이미지 경로는 그대로 쓰고 글만 바꿈) */
export const base = (slug: string): Project => {
  const p = PROJECTS.find((x) => x.slug === slug);
  if (!p) throw new Error(`unknown project: ${slug}`);
  return p;
};

type NodeText = Partial<Pick<ArchNode, 'label' | 'sub'>>;

/** 노드 글자 + 엣지 라벨(순서대로)만 바꾼 구조도 */
export function archEn(a: Architecture, nodes: Record<string, NodeText>, edgeLabels: string[]): Architecture {
  if (edgeLabels.length !== a.edges.length) throw new Error('edge label count mismatch');
  return {
    ...a,
    nodes: a.nodes.map((n) => ({ ...n, ...nodes[n.id] })),
    edges: a.edges.map(([from, to, , main], i) => [from, to, edgeLabels[i], main]),
  };
}

/** [제목, 분류, 설명, 구현 포인트] */
export type ScreenText = [title: string, category: string, description: string, detail: string];

export function screensEn(list: ProjectScreen[] | undefined, text: Record<string, ScreenText>): ProjectScreen[] | undefined {
  return list?.map((s) => {
    const t = text[s.id];
    if (!t) throw new Error(`missing screen text: ${s.id}`);
    const [title, category, description, detail] = t;
    return { ...s, title, category, description, detail };
  });
}
