import { Link } from 'react-router-dom';
import Section, { ElementBadge } from '../components/Section';
import { CATEGORY_COLORS } from '../components/elements';
import useScrollToHash from '../hooks/useScrollToHash';
import { site, themes } from '../content';

// /problems: the 8 themes and 24 problem statements.
export default function ProblemsPage() {
  useScrollToHash();
  return (
    <main>
      <Problems />
      <section className="section">
        <div className="panel cta">
          <p className="statement">Picked a problem? Submit your idea — it&apos;s free.</p>
          <div className="btn-row">
            <a className="btn btn-dark" href={site.submissionUrl} target="_blank" rel="noopener noreferrer">Submit your idea</a>
            <Link className="btn btn-light" to="/#guidelines">Read the guidelines</Link>
          </div>
        </div>
      </section>
    </main>
  );
}

function Problems() {
  return (
    <Section
      id="problems" num="01" sym="Ps" cat="t" title="Problem statements"
      aside={<span className="mono small muted">8 themes · 24 problems</span>}
    >
      <div className="grid grid-2">
        {themes.map((t, i) => (
          <article key={t.title} className="card theme">
            <div className="theme-head">
              <ElementBadge num={String(i + 1).padStart(2, '0')} sym={t.sym} color={CATEGORY_COLORS[t.cat]} size={64} />
              <div>
                <h3>{t.title}</h3>
                <p className="mono small muted">{t.sdg}</p>
              </div>
            </div>
            <span className="chip">{t.missions}</span>
            <ol className="plain problems">
              {t.problems.map((p, j) => (
                <li key={p}><span className="mono small muted">{i + 1}.{j + 1}</span><span>{p}</span></li>
              ))}
            </ol>
          </article>
        ))}
      </div>
    </Section>
  );
}
