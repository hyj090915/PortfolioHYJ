import { Fragment } from 'react';
import type { Trouble, TroubleRow } from '@/types/project';
import { useT } from '@/i18n';

function Row({ row: [label, value] }: { row: TroubleRow }) {
  const t = useT();
  if (value === null) return null;
  const res = label === t.detail.result ? 'res' : undefined;
  return (
    <Fragment>
      <dt className={res}>{label}</dt>
      <dd className={res}>
        {Array.isArray(value) ? <ul>{value.map((x) => <li key={x}>{x}</li>)}</ul> : value}
      </dd>
    </Fragment>
  );
}

/** 트러블슈팅을 에피소드처럼: 번호 · 큰 숫자 · 제목 · 문제→원인→해결→결과 */
export default function TroubleList({ items }: { items: Trouble[] }) {
  const t = useT();
  return (
    <ol className="episodes">
      {items.map((tr, i) => (
        <li key={tr.title} id={`episode-${i + 1}`} className="episode">
          <div className="episode-side">
            <span className="episode-no">{t.detail.episode(i + 1)}</span>
            <strong className="episode-big">{tr.big}</strong>
            <span className="episode-cap">{tr.cap}</span>
          </div>
          <div className="episode-main">
            <h3>{tr.title}</h3>
            <dl>{tr.rows.map((r) => <Row key={r[0]} row={r} />)}</dl>
          </div>
        </li>
      ))}
    </ol>
  );
}
