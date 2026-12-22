import { Link, useParams } from 'react-router-dom';
import { useProjects, useT } from '@/i18n';
import ArchDiagram from '@/components/detail/ArchDiagram';
import FlowSteps from '@/components/detail/FlowSteps';
import RoleCards from '@/components/detail/RoleCards';
import ScreenGallery from '@/components/detail/ScreenGallery';
import TroubleList from '@/components/detail/TroubleList';

/** 프로젝트 상세: 제목 → 개요 → 화면 → 구조 → 트러블슈팅 → 회고 → 다음 프로젝트 */
export default function ProjectPage() {
  const { slug } = useParams();
  const projects = useProjects();
  const t = useT();
  const i = projects.findIndex((x) => x.slug === slug);
  const p = projects[i];

  if (!p) {
    return (
      <main className="page-missing">
        <p>{t.detail.notFound}</p>
        <Link to="/" className="btn btn-primary">{t.nav.home}</Link>
      </main>
    );
  }

  const next = projects[(i + 1) % projects.length];

  return (
    <main className="project-page">
      <header className="project-head">
        <Link to="/#work" className="back-link">← {t.detail.back}</Link>
        <h1 className="project-title">{p.title}</h1>
        <p className="project-lead">{p.lead}</p>
        <p className="project-stack">{p.stack.join(' · ')}</p>
        {p.links.length > 0 && (
          <div className="project-actions">
            {p.links.map(([, href]) => (
              <a key={href} className="btn btn-primary" href={href} target="_blank" rel="noreferrer">{t.detail.visit} ↗</a>
            ))}
          </div>
        )}
      </header>

      <section className="d-sec">
        <h2 className="section-title">{t.detail.overview}</h2>
        <div className="overview">
          <div className="overview-text">
            {p.overview.map((para) => <p key={para}>{para}</p>)}
          </div>
          <dl className="plain-table">
            {p.meta.map(([k, v]) => (
              <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>
        </div>
        <h3 className="sub-title">{t.detail.built}</h3>
        <dl className="plain-table">
          {p.work.map(([group, items]) => (
            <div key={group}>
              <dt>{group}</dt>
              <dd><ul className="dash-list">{items.map((x) => <li key={x}>{x}</li>)}</ul></dd>
            </div>
          ))}
        </dl>
      </section>

      {p.screens?.length ? (
        <section className="d-sec" id="screens">
          <h2 className="section-title">{t.detail.screens}</h2>
          <ScreenGallery key={p.slug} screens={p.screens} projectTitle={p.title} />
        </section>
      ) : null}

      <section className="d-sec">
        <h2 className="section-title">{t.detail.architecture}</h2>
        <ArchDiagram arch={p.arch} />
        {p.roles && <RoleCards roles={p.roles} />}
        {p.flows.map((f) => <FlowSteps key={f.title} flow={f} />)}
        {p.learnings && (
          <>
            <h3 className="sub-title">{t.detail.learnings}</h3>
            <dl className="plain-table">
              {p.learnings.map(([title, body]) => (
                <div key={title}><dt>{title}</dt><dd>{body}</dd></div>
              ))}
            </dl>
          </>
        )}
      </section>

      <section className="d-sec">
        <h2 className="section-title">{t.detail.trouble}</h2>
        <TroubleList items={p.trouble} />
      </section>

      <section className="d-sec">
        <h2 className="section-title">{t.detail.retrospective}</h2>
        <dl className="plain-table">
          {p.retrospective.map(([title, body]) => (
            <div key={title}><dt>{title}</dt><dd>{body}</dd></div>
          ))}
        </dl>
      </section>

      <Link to={`/projects/${next.slug}`} className="next-project">
        <span>{t.detail.next}</span>
        <strong>{next.title} →</strong>
      </Link>
    </main>
  );
}
