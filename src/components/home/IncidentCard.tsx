import { Link } from 'react-router-dom';
import type { Project, Trouble } from '@/types/project';

/** 장애 하나: 큰 숫자 + 제목 + 어느 프로젝트인지 */
export default function IncidentCard({ project, trouble, index }: { project: Project; trouble: Trouble; index: number }) {
  return (
    <Link to={`/projects/${project.slug}#episode-${index + 1}`} className="card incident-card">
      <span className="incident-project">{project.title}</span>
      <strong className="incident-big">{trouble.big}</strong>
      <span className="incident-cap">{trouble.cap}</span>
      <h3>{trouble.title}</h3>
    </Link>
  );
}
