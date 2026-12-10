import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Section, { ElementBadge } from '../components/Section';
import { CATEGORY_COLORS } from '../components/elements';
import useDates from '../hooks/useDates';
import { formatRange } from '../api/eventDates';
import {
  site, organizers, steps, themes, prizes, prizeNotes, guidelines, fees, sponsorship, committee, faq, contact,
} from '../content';

// Grand Finale dates, from the admin panel when it has them.
function useFinale() {
  const { byKey } = useDates();
  const f = byKey.finale;
  return {
    short: formatRange(f.start, f.end),
    long: formatRange(f.start, f.end, { long: true }),
  };
}
const fill = (text, finale) => text.replaceAll('{finale}', finale.long);

export default function Home() {
  const { hash } = useLocation();
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [hash]);

  return (
    <main>
      <Hero />
      <About />
      <HowItWorks />
      <Guidelines />
      <Problems />
      <Prizes />
      <Dates />
      <Fees />
      <Sponsors />
      <Committee />
      <Faq />
      <Contact />
    </main>
  );
}

function Hero() {
  const finale = useFinale();
  return (
    <section className="hero">
      <div className="hero-card">
        <div className="hero-kicker">
          <div className="hero-tile">
            <span>2027</span>
            <strong>Ch</strong>
            <span className="hero-tile-name">ChEMATHON</span>
          </div>
          <p className="mono muted">
            Third edition of the
            <br />
            IIChE Hackathon<span className="cursor">_</span>
          </p>
        </div>
        <h1>
          {site.headline[0]}
          <br />
          {site.headline[1]}
        </h1>
        <p className="lead">
          {site.theme}. 24 problem statements across 8 themes.
        </p>
        <div className="btn-row">
          <a className="btn btn-dark" href={site.submissionUrl} target="_blank" rel="noopener noreferrer">Submit your idea — free</a>
          <a className="btn btn-light" href="#problems">See problem statements</a>
        </div>
        <dl className="facts">
          <div><dt>Grand finale</dt><dd>{finale.short}</dd></div>
          <div><dt>Where</dt><dd>{site.venueShort}</dd></div>
          <div><dt>Prizes</dt><dd>{site.prizePool}</dd></div>
        </dl>
      </div>
    </section>
  );
}

function About() {
  const finale = useFinale();
  return (
    <Section id="about" num="01" sym="Ab" cat="n" title="About">
      <div className="split">
        <div className="stack">
          <p className="label">Theme</p>
          <p className="statement">{site.theme}</p>
          <p className="muted body">
            {site.name} is the third edition of the IIChE Hackathon. Teams submit ideas against 24 problem
            statements tied to India&apos;s national missions and the UN Sustainable Development Goals.
            Shortlisted teams build and present their solutions at the Grand Finale at {site.venue},
            from {finale.long}.
          </p>
        </div>
        <div className="stack stack-sm">
          <div className="card">
            <p className="label">Organized by</p>
            {organizers.organizedBy.map((o) => <strong key={o}>{o}</strong>)}
          </div>
          <div className="card">
            <p className="label">In association with</p>
            {organizers.inAssociationWith.map((o) => <strong key={o}>{o}</strong>)}
          </div>
        </div>
      </div>
      <div className="logos">
        {organizers.logos.map((l) => (
          <div key={l.src} className="card logo"><img src={l.src} alt={l.alt} /></div>
        ))}
      </div>
    </Section>
  );
}

function HowItWorks() {
  const { byKey } = useDates();
  return (
    <Section id="how" num="02" sym="Hw" cat="e" title="How it works">
      <ol className="grid grid-4 plain">
        {steps.map((s, i) => (
          <li key={s.title} className={`card ${s.highlight ? 'card-accent' : ''}`}>
            <span className="mono small">
              STEP {i + 1} · {formatRange(byKey[s.from].start, byKey[s.to].end).toUpperCase()}
            </span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

function Guidelines() {
  const finale = useFinale();
  return (
    <Section id="guidelines" num="03" sym="Gl" cat="e" title="Guidelines">
      <ol className="grid grid-2 plain">
        {guidelines.map((g, i) => (
          <li key={g} className="card guideline">
            <span className="guideline-n mono">{String(i + 1).padStart(2, '0')}</span>
            <p>{fill(g, finale)}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

function Problems() {
  return (
    <Section
      id="problems" num="04" sym="Ps" cat="t" title="Problem statements"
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

function Prizes() {
  return (
    <Section id="prizes" num="05" sym="Pz" cat="h" title="Prizes" aside={<strong className="aside-strong">{site.prizePool} in prizes</strong>}>
      <div className="grid grid-3">
        {prizes.map((p) => (
          <div key={p.place} className={`card prize ${p.highlight ? 'card-accent' : ''}`}>
            <span className="mono small">{p.place.toUpperCase()}</span>
            <span className="small">Up to</span>
            <span className="prize-amount">{p.amount}</span>
          </div>
        ))}
      </div>
      <div className="card note">
        <span aria-hidden="true" className="note-icon">★</span>
        <p>{prizeNotes.special} <span className="muted">{prizeNotes.rules}</span></p>
      </div>
    </Section>
  );
}

// Event dates come from AMS (eventDates) when the admin panel has them; otherwise content.js.
function Dates() {
  const { list: raw } = useDates();
  const list = raw.map((d, i) => ({
    label: d.label,
    date: formatRange(d.start, d.end),
    was: d.was ? formatRange(d.was) : null,
    highlight: d.key ? d.key === 'finale' : i === raw.length - 1,
  }));
  return (
    <Section id="dates" num="06" sym="Dt" cat="g" title="Important dates">
      <ol className="grid grid-dates plain">
        {list.map((d) => (
          <li key={d.label + d.date} className={`card ${d.highlight ? 'card-accent' : ''}`}>
            <span className="date">{d.date}</span>
            {d.was && <s className="mono small muted">{d.was}</s>}
            <span className={d.highlight ? '' : 'muted'}>{d.label}</span>
          </li>
        ))}
      </ol>
      <p className="small muted">All dates and timings are subject to change. Please check your email regularly for updates.</p>
    </Section>
  );
}

function Fees() {
  return (
    <Section
      id="fees" num="07" sym="Rg" cat="a" title="Registration fees"
      aside={<a className="btn btn-dark" href={site.submissionUrl} target="_blank" rel="noopener noreferrer">Submit your idea</a>}
    >
      <div className="split split-fees">
        <div className="stack stack-sm">
          <div className="table-wrap">
            <table className="tbl">
              <thead><tr><th>Participants</th><th>IIChE member</th><th>Non-IIChE</th></tr></thead>
              <tbody>
                {fees.rows.map((r) => (
                  <tr key={r.who}><td>{r.who}</td><td className="num">{r.member}</td><td className="num">{r.nonMember}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="card note">
            <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M12 11v5" /><path d="M12 8h.01" /></svg>
            <p>{fees.note}</p>
          </div>
          <div className="card">
            <p className="label">Important information</p>
            <ul className="info-list">
              {fees.info.map((t) => <li key={t}>{t}</li>)}
            </ul>
          </div>
        </div>
        <div className="card qr">
          <span className="mono small muted">SCAN &amp; PAY</span>
          <img src={fees.qr} alt="QR code for registration payment" />
          <span className="small muted">for Grand Finale registration payment</span>
        </div>
      </div>
    </Section>
  );
}

function Sponsors() {
  return (
    <Section
      id="sponsors" num="08" sym="Sp" cat="m" title="Sponsorship"
      aside={<a className="btn btn-light" href={`mailto:${contact.email}?subject=Sponsorship%20-%20IIChE-ChEMATHON%202027`}>Become a sponsor</a>}
    >
      <p className="muted body">{sponsorship.intro}</p>
      <div className="table-wrap">
        <table className="tbl">
          <thead><tr><th>Category</th><th>Amount</th></tr></thead>
          <tbody>
            {sponsorship.tiers.map((t) => (
              <tr key={t.category}><td>{t.category}</td><td className="num">{t.amount}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </Section>
  );
}

function Committee() {
  return (
    <Section id="committee" num="09" sym="Oc" cat="l" title="Committee">
      {committee.map((g) => (
        <div key={g.role} className="stack stack-sm">
          <h3 className="label">{g.role}</h3>
          <div className="grid grid-people">
            {g.people.map((p) => (
              <div key={p.name} className="card person">
                <strong>{p.name}</strong>
                <span className="small muted">{p.title}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </Section>
  );
}

function Faq() {
  const finale = useFinale();
  return (
    <Section id="faq" num="10" sym="Fq" cat="m" title="FAQ">
      <div className="faq">
        {faq.map((f) => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <p>{fill(f.a, finale)}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}

function Contact() {
  const finale = useFinale();
  return (
    <Section id="contact" num="11" sym="Ct" cat="p" title="Venue and contact">
      <div className="grid grid-2">
        <div className="card">
          <p className="label">Venue</p>
          <strong className="big">{site.venue}</strong>
          <p className="muted">Grand Finale · {finale.long}</p>
        </div>
        <div className="card card-dark">
          <p className="label">Contact us</p>
          {contact.phones.map((p) => (
            <a key={p} href={`tel:${p.replace(/-/g, '')}`}>{p}</a>
          ))}
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
          <a href={contact.website}>{contact.website.replace('https://', '')}</a>
        </div>
      </div>
    </Section>
  );
}
