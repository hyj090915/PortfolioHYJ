import { useProjects, useT } from '@/i18n';
import Billboard from '@/components/home/Billboard';
import Shelf from '@/components/home/Shelf';
import ProjectCard from '@/components/home/ProjectCard';
import IncidentCard from '@/components/home/IncidentCard';
import ScreenCard from '@/components/home/ScreenCard';
import TrustSection from '@/components/home/TrustSection';
import AwardsSection from '@/components/home/AwardsSection';
import StackSection from '@/components/home/StackSection';
import ContactSection from '@/components/home/ContactSection';

/** 화면마다 한두 장씩 섞어서 보여줄 대표 화면 */
const SCREEN_PICKS: Record<string, string[]> = {
  'gbsw-dorm': ['penalty-request', 'my-points-mobile', 'calendar', 'login-mobile'],
  newstory: ['fairytale', 'card-summary', 'direct-convert', 'inline-glossary'],
  'aware-ai': ['analysis-result', 'style-products', 'generated-style'],
};

export default function HomePage() {
  const projects = useProjects();
  const t = useT();
  const incidents = projects.flatMap((p) => p.trouble.map((trouble, index) => ({ p, trouble, index })));
  const screens = [0, 1, 2, 3].flatMap((k) =>
    projects.flatMap((p) => {
      const id = SCREEN_PICKS[p.slug]?.[k];
      const s = id ? p.screens?.find((x) => x.id === id) : undefined;
      return s ? [{ p, s }] : [];
    }),
  );

  return (
    <main>
      <Billboard />
      <div className="rows">
        <Shelf id="work" title={t.rows.projects} sub={t.rows.projectsSub} variant="wide">
          {projects.map((p) => <ProjectCard key={p.slug} project={p} />)}
        </Shelf>
        <Shelf title={t.rows.incidents} sub={t.rows.incidentsSub} variant="small">
          {incidents.map(({ p, trouble, index }) => (
            <IncidentCard key={p.slug + index} project={p} trouble={trouble} index={index} />
          ))}
        </Shelf>
        <Shelf title={t.rows.screens} sub={t.rows.screensSub} variant="tall">
          {screens.map(({ p, s }) => <ScreenCard key={p.slug + s.id} project={p} screen={s} />)}
        </Shelf>
      </div>
      <TrustSection />
      <StackSection />
      <AwardsSection />
      <ContactSection />
    </main>
  );
}
