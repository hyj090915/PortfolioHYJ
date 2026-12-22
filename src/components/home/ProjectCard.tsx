import { Link } from 'react-router-dom';
import type { Project } from '@/types/project';

/** 프로젝트 카드: 이미지 · 제목 · 한 줄 요약 */
export default function ProjectCard({ project: p }: { project: Project }) {
  return (
    <Link to={`/projects/${p.slug}`} className="card">
      <div className="card-art">
        {p.image && <img src={p.image.src} alt={p.image.alt} loading="lazy" decoding="async" />}
      </div>
      <div className="card-body">
        <h3>{p.title}</h3>
        <p>{p.summary}</p>
      </div>
    </Link>
  );
}
