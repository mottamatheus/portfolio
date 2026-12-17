import { useState } from 'react';

// Illustrative numbers only — shaped like the mockup, not Aura's real data.
const stages = [
  { name: 'Sessions', count: 10000, color: 'bg-accent' },
  { name: 'Leads', count: 6400, color: 'bg-accent-2' },
  { name: 'Calls', count: 4000, color: 'bg-accent-3' },
  { name: 'Sales', count: 2200, color: 'bg-accent-4' },
  { name: 'AI analyses', count: 1400, color: 'bg-paper' },
];

const fmt = new Intl.NumberFormat('en-US');
const pct = (a: number, b: number) => `${Math.round((a / b) * 100)}%`;

export default function FunnelDemo() {
  const [active, setActive] = useState(1);
  const s = stages[active];
  const prev = stages[active - 1];
  const top = stages[0];

  return (
    <div className="rounded-[18px] border border-rule bg-surface p-6 md:p-8">
      <div className="flex justify-between font-mono text-xs text-muted">
        <span>FUNNEL · ILLUSTRATIVE DATA</span>
        <span>Select a stage</span>
      </div>
      <fieldset className="m-0 mt-6 flex h-[200px] min-w-0 items-end gap-3 border-0 p-0">
        <legend className="sr-only">Funnel stages</legend>
        {stages.map((st, i) => (
          <button
            key={st.name}
            type="button"
            aria-pressed={i === active}
            aria-label={`${st.name}: ${fmt.format(st.count)}`}
            onClick={() => setActive(i)}
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            className={
              'flex-1 cursor-pointer rounded-t-md border-0 p-0 transition-opacity ' +
              st.color +
              (i === active ? ' opacity-100 outline-2 outline-offset-2 outline-accent' : ' opacity-60')
            }
            style={{ height: `${(st.count / top.count) * 100}%` }}
          />
        ))}
      </fieldset>
      <div className="mt-2.5 flex justify-between gap-2 text-xs text-muted">
        {stages.map((st) => (
          <span key={st.name} className="flex-1 text-center">
            {st.name}
          </span>
        ))}
      </div>
      <p aria-live="polite" className="mt-6 mb-0 text-lg">
        <span className="font-semibold">{s.name}</span>: {fmt.format(s.count)}
        {prev && (
          <span className="text-muted">
            {' '}· {pct(s.count, prev.count)} of {prev.name.toLowerCase()} · {pct(s.count, top.count)} of all sessions
          </span>
        )}
      </p>
    </div>
  );
}
