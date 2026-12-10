import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { pulse, site, nav as staticNav, contact } from '../content';
import useConfData from '../hooks/useConfData';
import { mapNavItem, resolveHref } from '../api/conference';
import PulseWall from './PulseWall';
import { CATEGORY_COLORS } from './elements';

const BADGE_CATS = 'ntehgalp';

// Page frame shared by every route: the full-page pulse wall, header and footer.
export default function Layout({ children }) {
  return (
    <div className="page" style={{ '--accent': pulse.accent }}>
      <PulseWall />
      <Header />
      {children}
      <Footer />
    </div>
  );
}

function NavLink({ item, className = '' }) {
  const { pathname } = useLocation();
  const href = item.href || '#';
  // Element badge, visible only in the mobile menu. Admin-panel items without
  // one get the first two letters of their label.
  const sym = item.sym || (item.label || '').replace(/[^A-Za-z]/g, '').slice(0, 2).replace(/^./, (c) => c.toUpperCase());
  const content = (
    <>
      {item.badgeIndex != null && (
        <span className="nav-badge" aria-hidden="true" style={{ background: CATEGORY_COLORS[item.cat || BADGE_CATS[item.badgeIndex % BADGE_CATS.length]] }}>
          {sym}
        </span>
      )}
      <span>{item.label}</span>
    </>
  );
  if (item.isExternal || href.startsWith('http')) {
    return (
      <a className={className} href={href} target="_blank" rel="noopener noreferrer">
        {content}
      </a>
    );
  }
  if (href.startsWith('#')) {
    // in-page anchors work from any route
    return (
      <Link className={className} to={`/${href}`}>
        {content}
      </Link>
    );
  }
  const active = href !== '/' && pathname === href;
  return (
    <Link className={`${className} ${active ? 'active' : ''}`.trim()} to={href} aria-current={active ? 'page' : undefined}>
      {content}
    </Link>
  );
}

function Header() {
  // Admin-driven menu (MAC2027 navbar behaviour): used only when the admin
  // panel has navbarMode "dynamic" and at least one item; otherwise the
  // static menu from content.js.
  const { data } = useConfData((id) => `navitem/public/${id}`);
  let items = staticNav;
  let button = { label: 'Submit idea', href: site.submissionUrl, isExternal: true };
  const dyn = data?.navbarMode === 'dynamic' && Array.isArray(data.items) ? data.items : [];
  if (dyn.length) {
    items = dyn.filter((i) => !i.isButton).map(mapNavItem);
    const btn = dyn.find((i) => i.isButton);
    if (btn) button = { label: btn.label, href: resolveHref(btn), isExternal: btn.linkType === 'external' };
  }

  // Mobile hamburger menu: closes on navigation, Esc, or a tap outside.
  const [open, setOpen] = useState(false);
  const headerRef = useRef(null);
  const location = useLocation();
  useEffect(() => setOpen(false), [location.pathname, location.hash]);
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    const onDown = (e) => !headerRef.current?.contains(e.target) && setOpen(false);
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onDown);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onDown);
    };
  }, [open]);
  const onNavClick = (e) => {
    if (e.target.closest('a')) setOpen(false);
  };

  return (
    <header ref={headerRef} className={`site-header ${open ? 'is-open' : ''}`}>
      <Link to="/" className="brand">
        <span className="brand-tile">Ch</span>
        {site.name}
      </Link>
      {/* Top line, next to the logo (a copy inside the phone menu is used on small screens). */}
      <NavLink item={button} className="btn btn-dark btn-sm header-cta" />
      <button
        type="button"
        className="menu-toggle"
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        aria-controls="primary-nav"
        onClick={() => setOpen((o) => !o)}
      >
        <span /><span /><span />
      </button>
      <nav id="primary-nav" aria-label="Primary" className="site-nav" onClick={onNavClick}>
        {items.map((item, i) => ({ ...item, badgeIndex: i })).map((item) =>
          item.subItems ? (
            <details key={item.label} className="nav-menu">
              <summary>{item.label}</summary>
              <div className="nav-menu-list">
                {item.subItems.map((s) => (
                  <NavLink key={s.label} item={s} />
                ))}
              </div>
            </details>
          ) : (
            <NavLink key={item.label} item={item} />
          ),
        )}
        <NavLink item={button} className="btn btn-dark btn-sm nav-cta" />
      </nav>
    </header>
  );
}

function Footer() {
  return (
    <footer className="section">
      <div className="site-footer">
        <span className="brand brand-light">
          <span className="brand-tile brand-tile-sm">Ch</span>
          {site.name}
        </span>
        <span>{site.edition} · NIT Jalandhar</span>
        <a href={`mailto:${contact.email}`}>{contact.email}</a>
      </div>
    </footer>
  );
}
