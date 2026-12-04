import Link from 'next/link';

export const metadata = { title: 'Servicios RSU — Norte Circular' };

export default function ServiciosRSU() {
  return (
    <div>
      {/* HERO BAND */}
      <section style={{ background: 'linear-gradient(120deg, #0A2750 0%, #0D47A1 100%)', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: -90, right: -60, width: 360, height: 360, borderRadius: '50%', background: 'radial-gradient(circle, rgba(153,204,0,.16), transparent 70%)' }} />
        <div style={{ maxWidth: 1240, margin: '0 auto', padding: '84px 32px 76px', position: 'relative', zIndex: 2 }}>
          <div style={{ fontFamily: 'var(--mono)', fontSize: 12, letterSpacing: 1, color: '#8FB0DA', marginBottom: 22 }}><Link href="/" style={{ color: '#8FB0DA', textDecoration: 'none' }}>Inicio</Link> / Servicios RSU</div>
          <div className="nc-pill-tag" style={{ background: 'rgba(153,204,0,.16)', border: '1px solid rgba(153,204,0,.4)', padding: '7px 14px', marginBottom: 20 }}>
            <span style={{ width: 15, height: 15, border: '2.5px solid #99CC00', borderRadius: 4 }} />
            <span style={{ fontFamily: 'var(--mono)', fontSize: 11.5, letterSpacing: 1.5, color: '#BEE36A', textTransform: 'uppercase' }}>Para municipios</span>
          </div>
          <h1 className="nc-h1" style={{ fontSize: 50, color: '#fff', margin: '0 0 20px', maxWidth: 760 }}>Gestión integral de residuos sólidos urbanos</h1>
          <p style={{ fontSize: 18.5, lineHeight: 1.6, color: '#C7D6EC', maxWidth: 600, margin: '0 0 32px' }}>Diseñamos, operamos y monitoreamos el sistema de RSU de tu localidad de punta a punta, con infraestructura, tecnología y trazabilidad propias.</p>
          <Link href="/contacto" className="nc-btn nc-btn-lime" style={{ padding: '15px 30px', boxShadow: '0 10px 28px rgba(153,204,0,.35)' }}>Solicitar propuesta técnica</Link>
        </div>
      </section>

      {/* STATS */}
      <section style={{ background: '#fff', borderBottom: '1px solid #ECEFF3' }}>
        <div className="nc-grid g4" style={{ maxWidth: 1240, margin: '0 auto', padding: '44px 32px', gap: 28 }}>
          <RsuStat value="14" label="Municipios operados" />
          <RsuStat value="98" suffix="%" delay={80} label="Cumplimiento de rutas" />
          <RsuStat value="62" suffix="%" delay={160} label="Tasa de valorización" />
          <RsuStat raw="24/7" delay={240} label="Monitoreo y soporte" />
        </div>
      </section>

      {/* SERVICE CARDS */}
      <section className="nc-section" style={{ maxWidth: 1240, margin: '0 auto' }}>
        <div style={{ padding: '0 32px' }}>
          <div data-reveal="up" style={{ marginBottom: 52, maxWidth: 620 }}>
            <span className="nc-eyebrow">Qué incluye</span>
            <h2 className="nc-h2" style={{ fontSize: 40 }}>Un sistema completo, no servicios sueltos</h2>
          </div>
          <div className="nc-grid g3" style={{ gap: 24 }}>
            <SvcCard bg="#EBF1FB" mark="square" title="Recolección diferenciada" body="Rutas optimizadas y flota propia para recolección selectiva domiciliaria y de grandes generadores." />
            <SvcCard bg="#EBF1FB" mark="box" delay={80} title="Plantas de clasificación" body="Centros de separación donde recuperamos reciclables y preparamos los flujos para su valorización." />
            <SvcCard bg="#ECF6EC" mark="leaf" delay={160} title="Tratamiento y compostaje" body="Compostaje de la fracción orgánica que se transforma en enmiendas para el desarrollo agropecuario." />
            <SvcCard bg="#F3F7EE" mark="dot" title="Valorización de reciclables" body="Industrialización y comercialización de materiales recuperados (peletizado), cerrando el ciclo del residuo." />
            <SvcCard bg="#EBF1FB" mark="bars" delay={80} title="Trazabilidad y créditos verdes" body="Tableros con cobertura, toneladas y desvío de relleno. El dato habilita créditos verdes para el municipio." />
            <SvcCard bg="#ECF6EC" mark="arc" delay={160} title="Red logística regional" body="Escala del Norte Grande: nodos centrales y satélites coordinados para optimizar costos y disposición." />
          </div>
        </div>
      </section>

      {/* PROCESO */}
      <section style={{ background: 'linear-gradient(180deg, #EEF3FB 0%, #FAFAFA 100%)' }}>
        <div style={{ maxWidth: 1240, margin: '0 auto', padding: '96px 32px' }}>
          <div data-reveal="up" style={{ textAlign: 'center', maxWidth: 640, margin: '0 auto 56px' }}>
            <span className="nc-eyebrow blue">Cómo trabajamos</span>
            <h2 className="nc-h2" style={{ fontSize: 40 }}>Cuatro pasos, una transición</h2>
          </div>
          <div className="nc-grid g4" style={{ gap: 20 }}>
            <ProcStep n="01" title="Diagnóstico" body="Relevamiento del sistema actual de tu localidad y su infraestructura." />
            <ProcStep n="02" title="Diseño" body="Propuesta técnica y económica a medida para la licitación." delay={100} />
            <ProcStep n="03" title="Implementación" body="Puesta en marcha de nodos, plantas y equipos con tu comunidad." delay={200} />
            <ProcStep n="04" title="Monitoreo" body="Reportes continuos y mejora del desempeño del sistema." delay={300} highlight />
          </div>
        </div>
      </section>

      {/* PARA TU MUNICIPIO */}
      <section className="nc-section" style={{ maxWidth: 1240, margin: '0 auto' }}>
        <div style={{ padding: '0 32px' }}>
          <div className="nc-grid g2 nc-collapse" style={{ gap: 56, alignItems: 'center' }}>
            <div data-reveal="left" style={{ position: 'relative', borderRadius: 22, overflow: 'hidden', aspectRatio: '4 / 3', background: "url('/municipio.jpg') center/cover" }} />
            <div data-reveal="right">
              <span className="nc-eyebrow">Para tu gestión</span>
              <h2 className="nc-h2" style={{ fontSize: 34, margin: '16px 0 18px' }}>Resultados que tu comunidad ve</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <MuniPoint title="Menos residuos a relleno" body="Aumentamos la valorización y extendemos la vida útil de la disposición final." />
                <MuniPoint title="Empleo local y cooperativo" body="Generamos trabajo formal en cada localidad donde operamos." />
                <MuniPoint title="Visibilidad y créditos verdes" body="La trazabilidad da rédito político y desbloquea financiamiento para obra pública." />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: 'linear-gradient(120deg, #0D47A1 0%, #2E7D32 100%)' }}>
        <div style={{ maxWidth: 1240, margin: '0 auto', padding: '80px 32px', textAlign: 'center' }}>
          <h2 data-reveal="up" className="nc-h2" style={{ fontSize: 40, color: '#fff', margin: '0 0 16px' }}>¿Listo para transformar la gestión de tu municipio?</h2>
          <p data-reveal="up" data-reveal-delay="80" style={{ fontSize: 18, color: 'rgba(255,255,255,.9)', maxWidth: 540, margin: '0 auto 30px' }}>Contanos sobre tu localidad y preparamos una propuesta a tu medida.</p>
          <Link data-reveal="up" data-reveal-delay="160" href="/contacto" className="nc-btn nc-btn-lime" style={{ boxShadow: '0 12px 30px rgba(0,0,0,.18)' }}>Solicitar propuesta</Link>
        </div>
      </section>
    </div>
  );
}

function RsuStat({ value, raw, suffix, label, delay }: { value?: string; raw?: string; suffix?: string; label: string; delay?: number }) {
  return (
    <div data-reveal="up" {...(delay ? { 'data-reveal-delay': String(delay) } : {})}>
      <div style={{ fontFamily: 'var(--disp)', fontWeight: 700, fontSize: 34, color: '#0D47A1' }}>
        {raw ? raw : <><span data-count={value}>0</span>{suffix}</>}
      </div>
      <div style={{ fontSize: 14, color: '#6B7A85', marginTop: 4 }}>{label}</div>
    </div>
  );
}

const MARKS: Record<string, React.CSSProperties> = {
  square: { width: 16, height: 16, border: '2.5px solid #0D47A1', borderRadius: 4 },
  box: { width: 18, height: 18, border: '2.5px solid #0D47A1' },
  leaf: { width: 18, height: 18, border: '2.5px solid #2E7D32', borderRadius: '50%', borderRightColor: 'transparent', transform: 'rotate(-45deg)' },
  dot: { width: 15, height: 15, borderRadius: '50%', background: '#99CC00' },
  bars: { width: 4, height: 16, background: '#0D47A1', borderRadius: 2 },
  arc: { width: 18, height: 18, border: '2.5px solid #2E7D32', borderRadius: '50%', borderTopColor: 'transparent', transform: 'rotate(45deg)' },
};

function SvcCard({ bg, mark, title, body, delay }: { bg: string; mark: string; title: string; body: string; delay?: number }) {
  return (
    <div data-reveal="up" {...(delay ? { 'data-reveal-delay': String(delay) } : {})} className="nc-card nc-card-hover" style={{ borderRadius: 20, padding: '32px 28px' }}>
      <div style={{ width: 50, height: 50, borderRadius: 13, background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 20 }}>
        <span style={MARKS[mark]} />
      </div>
      <h3 className="nc-h3" style={{ fontSize: 19, margin: '0 0 9px' }}>{title}</h3>
      <p style={{ fontSize: 14.5, lineHeight: 1.6, color: 'var(--muted)', margin: 0 }}>{body}</p>
    </div>
  );
}

function ProcStep({ n, title, body, delay, highlight }: { n: string; title: string; body: string; delay?: number; highlight?: boolean }) {
  return (
    <div data-reveal="up" {...(delay ? { 'data-reveal-delay': String(delay) } : {})} style={{ background: highlight ? 'linear-gradient(150deg, #0D47A1, #0A2750)' : '#fff', border: highlight ? 'none' : '1px solid #E3EAF4', borderRadius: 18, padding: '30px 24px' }}>
      <div style={{ fontFamily: 'var(--disp)', fontWeight: 700, fontSize: 30, color: highlight ? '#BEE36A' : '#99CC00', marginBottom: 12 }}>{n}</div>
      <h4 style={{ fontFamily: 'var(--disp)', fontSize: 17, color: highlight ? '#fff' : '#0A2750', margin: '0 0 8px' }}>{title}</h4>
      <p style={{ fontSize: 14, lineHeight: 1.55, color: highlight ? '#C7D6EC' : '#6B7A85', margin: 0 }}>{body}</p>
    </div>
  );
}

function MuniPoint({ title, body }: { title: string; body: string }) {
  return (
    <div style={{ display: 'flex', gap: 13, alignItems: 'flex-start' }}>
      <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#99CC00', marginTop: 8, flex: 'none' }} />
      <div>
        <div style={{ fontFamily: 'var(--disp)', fontWeight: 600, fontSize: 16, color: '#0A2750' }}>{title}</div>
        <div style={{ fontSize: 14.5, color: '#6B7A85', lineHeight: 1.55 }}>{body}</div>
      </div>
    </div>
  );
}
