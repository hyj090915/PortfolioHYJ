import { Link, useParams } from 'react-router-dom';
import { useProjects, useT } from '@/i18n';
import { PROJECT_STATUS } from '@/lib/status';
import TechStack from '@/components/shared/TechStack';
import ArchDiagram from '@/components/detail/ArchDiagram';
import FlowSteps from '@/components/detail/FlowSteps';
import RoleCards from '@/components/detail/RoleCards';
import ScreenGallery from '@/components/detail/ScreenGallery';
import TroubleList from '@/components/detail/TroubleList';
import ProjectCard from '@/components/home/ProjectCard';

/** 프로젝트 상세: 타이틀 화면 → 개요 → 화면 → 구조 → 에피소드(트러블슈팅) → 회고 → 다른 프로젝트 */
export default function ProjectPage() {
  const { slug } = useParams();
  const projects = useProjects();
  const t = useT();
  const p = projects.find((x) => x.slug === slug);

  if (!p) {
    return (
      <main className="page-missing">
        <p>{t.detail.notFound}</p>
        <Link to="/" className="btn btn-secondary">{t.nav.home}</Link>
      </main>
    );
  }

  const status = PROJECT_STATUS[p.slug];
  const others = projects.filter((x) => x.slug !== p.slug);
  const sections = [
    ['overview', t.detail.overview],
    ...(p.screens?.length ? [['screens', t.detail.screens]] : []),
    ['architecture', t.detail.architecture],
    ['incidents', t.detail.trouble],
    ['retrospective', t.detail.retrospective],
  ] as [string, string][];

  return (
    <main className="project-page">
      <section className="title-card">
        <div className="title-card-art" aria-hidden="true">
          {p.image && <img src={p.image.src} alt="" />}
        </div>
        <div className="title-card-body">
          <Link to="/#work" className="back-link">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>{t.detail.back}
          </Link>
          <p className="eyebrow">PROJECT {p.no}</p>
          <h1 className="title-card-title">{p.title}</h1>
          <div className="card-tags title-tags">
            {status && <span className={`tag tag-${status}`}>{t.status[status]}</span>}
            {p.meta.slice(0, 2).map(([, v]) => <span key={v}>{v}</span>)}
          </div>
          <p className="title-card-lead">{p.lead}</p>
          <div className="billboard-actions">
            {p.links.map(([label, href]) => (
              <a key={href} className="btn btn-primary" href={href} target="_blank" rel="noreferrer">
                {t.detail.visit} <span className="btn-note">{label}</span>
              </a>
            ))}
            {p.screens?.length ? <a className="btn btn-secondary" href="#screens">{t.detail.browseScreens}</a> : null}
          </div>
          <TechStack items={p.stack} className="title-stack" />
        </div>
      </section>

      <nav className="section-tabs" aria-label={p.title}>
        {sections.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
      </nav>

      <div className="detail-wrap">
        <section className="d-sec" id="overview">
          <h2>{t.detail.overview}</h2>
          <div className="overview-grid">
            <div className="overview-text">
              {p.overview.map((para) => <p key={para}>{para}</p>)}
            </div>
            <dl className="overview-meta">
              {p.meta.map(([k, v]) => (
                <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
              ))}
            </dl>
          </div>
          <h3 className="sub-head">{t.detail.built}</h3>
          <div className="work-grid">
            {p.work.map(([group, items]) => (
              <div key={group}>
                <h4>{group}</h4>
                <ul>{items.map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
            ))}
          </div>
        </section>

        {p.screens?.length ? (
          <section className="d-sec" id="screens">
            <h2>{t.detail.screens}<small>{t.detail.screensCount(p.screens.length)}</small></h2>
            <ScreenGallery key={p.slug} screens={p.screens} projectTitle={p.title} />
          </section>
        ) : null}

        <section className="d-sec" id="architecture">
          <h2>{t.detail.architecture}<small>{t.detail.archSmall}</small></h2>
          <ArchDiagram arch={p.arch} />
          {p.roles && <RoleCards roles={p.roles} />}
          {p.flows.map((f) => <FlowSteps key={f.title} flow={f} />)}
          {p.learnings && (
            <div className="learnings">
              <h3 className="sub-head">{t.detail.learnings}</h3>
              <div className="learning-grid">
                {p.learnings.map(([title, body]) => (
                  <article key={title}><h4>{title}</h4><p>{body}</p></article>
                ))}
              </div>
            </div>
          )}
        </section>

        <section className="d-sec" id="incidents">
          <h2>{t.detail.trouble}<small>{t.detail.troubleCount(p.trouble.length)}</small></h2>
          <TroubleList items={p.trouble} />
        </section>

        <section className="d-sec" id="retrospective">
          <h2>{t.detail.retrospective}</h2>
          <div className="retro-grid">
            {p.retrospective.map(([title, body], i) => (
              <article key={title}>
                <span className="retro-no">{String(i + 1).padStart(2, '0')}</span>
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </section>
      </div>

      <section className="shelf shelf-wide more" aria-label={t.detail.more}>
        <header className="shelf-head"><h2>{t.detail.more}</h2></header>
        <div className="more-grid">
          {others.map((o) => <ProjectCard key={o.slug} project={o} />)}
        </div>
      </section>
    </main>
  );
}
