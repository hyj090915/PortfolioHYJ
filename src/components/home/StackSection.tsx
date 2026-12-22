import { useProfile, useT } from '@/i18n';

export default function StackSection() {
  const p = useProfile();
  const t = useT();
  return (
    <section className="section" aria-labelledby="stack-title">
      <h2 id="stack-title" className="section-title">{t.stack.title}</h2>
      <dl className="plain-table">
        {p.stack.map(([group, items]) => (
          <div key={group}>
            <dt>{group}</dt>
            <dd>{items.join(' · ')}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
