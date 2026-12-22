import { Link } from 'react-router-dom';
import type { Project, ProjectScreen } from '@/types/project';

export default function ScreenCard({ project, screen }: { project: Project; screen: ProjectScreen }) {
  const portrait = screen.height > screen.width;
  return (
    <Link to={`/projects/${project.slug}#screens`} className={portrait ? 'card screen-card portrait' : 'card screen-card'}>
      <div className="screen-card-art">
        <img src={screen.src} alt="" loading="lazy" decoding="async" />
      </div>
      <div className="screen-card-body">
        <span>{project.title}</span>
        <h3>{screen.title}</h3>
      </div>
    </Link>
  );
}
