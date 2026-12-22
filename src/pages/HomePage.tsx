import { useProjects, useT } from '@/i18n';
import Billboard from '@/components/home/Billboard';
import ProjectCard from '@/components/home/ProjectCard';
import AwardsSection from '@/components/home/AwardsSection';
import StackSection from '@/components/home/StackSection';
import ContactSection from '@/components/home/ContactSection';

/** 홈은 소개 → 프로젝트 → 스택 → 수상 → 연락처만. 화면 · 트러블슈팅 · 보안 이야기는 프로젝트 상세에서 */
export default function HomePage() {
  const projects = useProjects();
  const t = useT();
  return (
    <main>
      <Billboard />
      <section className="projects" id="work" aria-labelledby="work-title">
        <h2 id="work-title" className="section-title">{t.rows.projects}</h2>
        <div className="project-grid">
          {projects.map((p) => <ProjectCard key={p.slug} project={p} />)}
        </div>
      </section>
      <StackSection />
      <AwardsSection />
      <ContactSection />
    </main>
  );
}
