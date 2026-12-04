import Link from 'next/link';

export default function Footer() {
  return (
    <footer style={{ background: '#0A2750', color: '#C7D6EC', fontFamily: 'var(--body)', position: 'relative', overflow: 'hidden' }}>
      <div style={{ height: 5, width: '100%', background: 'linear-gradient(90deg, #99CC00 0%, #2E7D32 50%, #0D47A1 100%)' }} />
      <div className="nc-grid nc-foot-grid" style={{ maxWidth: 1240, margin: '0 auto', padding: '64px 32px 32px', gridTemplateColumns: '1.5fr 1fr 1fr 1.3fr', gap: 48 }}>
        <div>
          <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 11, textDecoration: 'none', marginBottom: 18 }}>
            <img src="/logo.png" alt="Norte Circular" style={{ width: 48, height: 48, objectFit: 'contain', flex: 'none' }} />
            <span style={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
              <span style={{ fontFamily: 'var(--mono)', fontSize: 9.5, letterSpacing: 3.5, color: 'var(--eco)', fontWeight: 700 }}>COOPERATIVA</span>
              <span style={{ fontFamily: 'var(--disp)', fontWeight: 700, fontSize: 17, letterSpacing: -0.3, color: '#fff', marginTop: 3 }}>NORTE CIRCULAR</span>
            </span>
          </Link>
          <p style={{ fontSize: 14.5, lineHeight: 1.65, color: '#93A8C8', maxWidth: 300, margin: '0 0 20px' }}>
            Transformamos residuos en recursos para el Norte Grande. Gestión integral de RSU y desarrollo agropecuario con economía circular y trazabilidad.
          </p>
          <div style={{ display: 'flex', gap: 10 }}>
            {['in', 'ig', 'fb'].map((s) => <span key={s} className="nc-foot-soc">{s}</span>)}
          </div>
        </div>

        <div>
          <h4 style={{ fontSize: 13, letterSpacing: 1.5, textTransform: 'uppercase', color: '#fff', margin: '0 0 18px' }}>Servicios</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
            <Link className="nc-foot-link" href="/servicios-rsu">Gestión de RSU</Link>
            <Link className="nc-foot-link" href="/agropecuario">Enmiendas y compost</Link>
            <Link className="nc-foot-link" href="/agropecuario">Servicios de campo</Link>
            <Link className="nc-foot-link" href="/impacto">Impacto ambiental</Link>
          </div>
        </div>

        <div>
          <h4 style={{ fontSize: 13, letterSpacing: 1.5, textTransform: 'uppercase', color: '#fff', margin: '0 0 18px' }}>Cooperativa</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
            <Link className="nc-foot-link" href="/#nosotros">Quiénes somos</Link>
            <Link className="nc-foot-link" href="/#licitaciones">Licitaciones y alianzas</Link>
            <Link className="nc-foot-link" href="/#comunidad">Comunidad</Link>
            <Link className="nc-foot-link" href="/contacto">Trabajá con nosotros</Link>
          </div>
        </div>

        <div>
          <h4 style={{ fontSize: 13, letterSpacing: 1.5, textTransform: 'uppercase', color: '#fff', margin: '0 0 18px' }}>Contacto</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 11, fontSize: 14.5, color: '#93A8C8' }}>
            <span>info@nortecircular.coop</span>
            <span>+54 385 XXX XXXX</span>
            <span style={{ lineHeight: 1.6 }}>Santiago del Estero<br />Norte Grande, Argentina</span>
          </div>
          <Link href="/contacto" className="nc-btn nc-btn-lime" style={{ marginTop: 18, padding: '10px 20px', fontSize: 14, boxShadow: 'none' }}>Sumate</Link>
        </div>
      </div>

      <div style={{ maxWidth: 1240, margin: '0 auto', padding: '22px 32px', borderTop: '1px solid rgba(255,255,255,.09)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap' }}>
        <span style={{ fontSize: 13, color: '#6E86A8' }}>© 2026 Cooperativa Norte Circular. Todos los derechos reservados.</span>
        <div style={{ display: 'flex', gap: 24 }}>
          <a href="#" style={{ color: '#6E86A8', textDecoration: 'none', fontSize: 13 }}>Privacidad</a>
          <a href="#" style={{ color: '#6E86A8', textDecoration: 'none', fontSize: 13 }}>Términos</a>
        </div>
      </div>
    </footer>
  );
}
