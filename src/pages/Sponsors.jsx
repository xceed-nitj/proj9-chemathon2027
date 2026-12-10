import Section, { ElementBadge } from '../components/Section';
import { CATEGORY_COLORS } from '../components/elements';
import useScrollToHash from '../hooks/useScrollToHash';
import { sponsorship } from '../content';

// /sponsors: sponsorship packages as cards, then contact details.
export default function SponsorsPage() {
  useScrollToHash();
  const c = sponsorship.contact;
  const mail = `mailto:${c.email}?subject=${encodeURIComponent('Sponsorship - IIChE-ChEMATHON 2027')}`;
  let n = 0;
  return (
    <main>
      <Section
        id="sponsors" num="01" sym="Sp" cat="m" title="Sponsorship"
        aside={<a className="btn btn-dark" href="#sponsor-contact">Become a sponsor</a>}
      >
        <p className="muted body">{sponsorship.intro}</p>
        {sponsorship.groups.map((g) => (
          <div key={g.title} className="stack stack-sm">
            <h3 className="label">{g.title}</h3>
            <div className="grid grid-tiers">
              {g.tiers.map((t) => {
                n += 1;
                return (
                  <div key={t.category} className={`card tier ${t.highlight ? 'card-accent' : ''}`}>
                    <ElementBadge num={String(n).padStart(2, '0')} sym={t.sym} color={CATEGORY_COLORS[t.cat]} size={56} />
                    <h4>{t.category}</h4>
                    <span className="tier-amount">{t.amount}</span>
                    {t.per && <span className="mono small muted">{t.per}</span>}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </Section>

      <Section id="sponsor-contact" num="02" sym="Ct" cat="p" title="Sponsorship contact">
        <div className="grid grid-2">
          <div className="card">
            <p className="label">Get in touch</p>
            <p className="body">{c.note}</p>
            <div className="btn-row">
              <a className="btn btn-dark" href={mail}>Email us</a>
            </div>
          </div>
          <div className="card card-dark">
            <p className="label">Contact</p>
            {c.phones.map((p) => (
              <a key={p} href={`tel:${p.replace(/-/g, '')}`}>{p}</a>
            ))}
            <a href={mail}>{c.email}</a>
          </div>
        </div>
      </Section>
    </main>
  );
}
