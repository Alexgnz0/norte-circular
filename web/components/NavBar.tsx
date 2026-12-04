'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';

const LINKS = [
  { key: 'inicio', label: 'Inicio', href: '/' },
  { key: 'rsu', label: 'Servicios RSU', href: '/servicios-rsu' },
  { key: 'agro', label: 'Agropecuario', href: '/agropecuario' },
  { key: 'impacto', label: 'Impacto', href: '/impacto' },
  { key: 'nosotros', label: 'Nosotros', href: '/#nosotros' },
];

function activeKey(pathname: string) {
  if (pathname.startsWith('/servicios-rsu')) return 'rsu';
  if (pathname.startsWith('/agropecuario')) return 'agro';
  if (pathname.startsWith('/impacto')) return 'impacto';
  if (pathname.startsWith('/contacto')) return 'contacto';
  return 'inicio';
}

export default function NavBar() {
  const pathname = usePathname();
  const active = activeKey(pathname);
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = headerRef.current;
    const onScroll = () => {
      if (el) el.style.boxShadow = window.scrollY > 16 ? '0 10px 30px rgba(13,42,92,.10)' : 'none';
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      ref={headerRef}
      style={{
        position: 'sticky', top: 0, zIndex: 100, width: '100%',
        background: 'rgba(255,255,255,0.92)', backdropFilter: 'saturate(140%) blur(10px)',
        WebkitBackdropFilter: 'saturate(140%) blur(10px)', borderBottom: '1px solid #ECEFF3',
        transition: 'box-shadow .25s ease',
      }}
    >
      <nav style={{ maxWidth: 1240, margin: '0 auto', padding: '12px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 20 }}>
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 11, textDecoration: 'none' }}>
          <img src="/logo.png" alt="Norte Circular" style={{ width: 48, height: 48, objectFit: 'contain', flex: 'none' }} />
          <span style={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
            <span style={{ fontFamily: 'var(--mono)', fontSize: 9.5, letterSpacing: 3.5, color: 'var(--agro)', fontWeight: 700 }}>COOPERATIVA</span>
            <span style={{ fontFamily: 'var(--disp)', fontWeight: 700, fontSize: 17, letterSpacing: -0.3, color: 'var(--blue)', marginTop: 3 }}>NORTE CIRCULAR</span>
          </span>
        </Link>

        <div className="nc-nav-links" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          {LINKS.map((l) => (
            <Link key={l.key} href={l.href} className={`nc-navlink${active === l.key ? ' active' : ''}`}>{l.label}</Link>
          ))}
        </div>

        <Link className="nc-cta-desktop nc-btn nc-btn-lime" href="/contacto" style={{ padding: '11px 22px', fontSize: 14.5, boxShadow: '0 6px 16px rgba(153,204,0,.32)', whiteSpace: 'nowrap' }}>Sumate</Link>

        <button className="nc-burger" onClick={() => setOpen((o) => !o)} aria-label="Abrir menú"
          style={{ flexDirection: 'column', gap: 5, background: 'none', border: 'none', cursor: 'pointer', padding: 8, width: 42, height: 42, alignItems: 'center', justifyContent: 'center' }}>
          {[0, 1, 2].map((i) => <span key={i} style={{ width: 22, height: 2.5, borderRadius: 2, background: '#0A2750' }} />)}
        </button>
      </nav>

      <div className="nc-mobile-menu" style={{ display: open ? 'flex' : 'none', flexDirection: 'column', position: 'absolute', top: '100%', left: 0, right: 0, background: '#fff', borderBottom: '1px solid #ECEFF3', boxShadow: '0 18px 36px rgba(13,42,92,.12)', padding: '14px 24px 22px', gap: 2 }}>
        {LINKS.map((l) => (
          <Link key={l.key} href={l.href} onClick={() => setOpen(false)} style={{ fontFamily: 'var(--body)', fontWeight: 600, fontSize: 16, color: '#233642', textDecoration: 'none', padding: '13px 6px', borderBottom: '1px solid #F0F2F4' }}>{l.label}</Link>
        ))}
        <Link href="/contacto" onClick={() => setOpen(false)} style={{ fontFamily: 'var(--body)', fontWeight: 700, fontSize: 16, color: '#0A2750', textDecoration: 'none', background: 'var(--eco)', padding: 14, borderRadius: 12, textAlign: 'center', marginTop: 10 }}>Sumate</Link>
      </div>
    </header>
  );
}
