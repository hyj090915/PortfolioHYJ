import { Link } from 'react-router-dom';
import type { Project } from '@/types/project';
import { useT } from '@/i18n';
import { PROJECT_STATUS, startYear } from '@/lib/status';

/** 프로젝트 카드: 대표 이미지 + 제목, 올리면 요약과 스택이 아래에서 올라온다 */
export default function ProjectCard({ project: p }: { project: Project }) {
  const t = useT();
  const status = PROJECT_STATUS[p.slug];
  const period = p.meta[0]?.[1];
  return (
    <Link to={`/projects/${p.slug}`} className="card project-card">
      <div className="card-art">
        {p.image && <img src={p.image.src} alt={p.image.alt} loading="lazy" decoding="async" />}
      </div>
      <div className="card-body">
        <div className="card-tags">
          {status && <span className={`tag tag-${status}`}>{t.status[status]}</span>}
          <span className="card-year">{startYear(period)}</span>
          <span>{p.roleLabel}</span>
        </div>
        <h3>{p.title}</h3>
        <p>{p.summary}</p>
        <p className="card-stack">{p.stackLine}</p>
      </div>
    </Link>
  );
}
