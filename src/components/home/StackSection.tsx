import { useProfile, useT } from '@/i18n';
import TechStack from '@/components/shared/TechStack';

export default function StackSection() {
  const p = useProfile();
  const t = useT();
  return (
    <section className="section stack" aria-labelledby="stack-title">
      <header className="section-head">
        <h2 id="stack-title">{t.stack.title}</h2>
        <p>{t.stack.sub}</p>
      </header>
      <dl className="stack-grid">
        {p.stack.map(([group, items]) => (
          <div key={group}>
            <dt>{group}</dt>
            <dd><TechStack items={items} /></dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
