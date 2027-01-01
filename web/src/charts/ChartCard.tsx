import { useId, useState, type ReactNode } from 'react';
import './charts.css';

interface Props {
  title: string;
  /** A short note under the title (what is counted, how many have the figure). */
  sub?: ReactNode;
  /** The chart's data as a table: the accessible twin, one toggle away. */
  table?: { cols: [string, string]; rows: [string, string][] };
  children: ReactNode;
  /** Span the whole row of the grid. */
  wide?: boolean;
  className?: string;
}

/** A chart's card: title, note, and a Table toggle that swaps the chart for the same figures as a table. */
export default function ChartCard({ title, sub, table, children, wide, className }: Props) {
  const [asTable, setAsTable] = useState(false);
  const id = useId();
  return (
    <section className={`cg-card${wide ? ' wide' : ''}${className ? ` ${className}` : ''}`} aria-labelledby={id}>
      <header className="cg-card-head">
        <h3 id={id}>{title}</h3>
        {table && table.rows.length > 0 && (
          <button className="cg-table-btn" aria-pressed={asTable} onClick={() => setAsTable((v) => !v)} title={asTable ? 'Show the chart' : 'Show these figures as a table'}>
            {asTable ? 'Chart' : 'Table'}
          </button>
        )}
      </header>
      {sub && <p className="cg-sub">{sub}</p>}
      {asTable && table ? (
        <div className="cg-table-wrap">
          <table className="cg-table">
            <thead>
              <tr>
                <th scope="col">{table.cols[0]}</th>
                <th scope="col" className="num">
                  {table.cols[1]}
                </th>
              </tr>
            </thead>
            <tbody>
              {table.rows.map(([a, b], i) => (
                <tr key={`${a}${i}`}>
                  <th scope="row">{a}</th>
                  <td className="num">{b}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        children
      )}
    </section>
  );
}
