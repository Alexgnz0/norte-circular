import Link from 'next/link';

export const metadata = { title: 'Impacto — Norte Circular' };

const COMPOSITION = [
  { label: 'Orgánico → compost', pct: 45, color: '#2E7D32' },
  { label: 'Plástico → peletizado', pct: 22, color: '#0D47A1' },
  { label: 'Papel y cartón', pct: 16, color: '#1565C0' },
  { label: 'Vidrio', pct: 10, color: '#5A9A1E' },
  { label: 'Metales', pct: 7, color: '#99CC00' },
];

export default function Impacto() {
  return (
    <div>
      {/* HERO */}
      <section style={{ background: 'linear-gradient(120deg, #0A2750 0%, #0D47A1 55%, #2E7D32 130%)', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: -90, right: -50, width: 360, height: 360, borderRadius: '50%', background: 'radial-gradient(circle, rgba(153,204,0,.18), transparent 70%)' }} />
        <div style={{ maxWidth: 1240, margin: '0 auto', padding: '84px 32px 76px', position: 'relative', zIndex: 2 }}>
          <div style={{ fontFamily: 'var(--mono)', fontSize: 12, letterSpacing: 1, color: '#8FB0DA', marginBottom: 22 }}><Link href="/" style={{ color: '#8FB0DA', textDecoration: 'none' }}>Inicio</Link> / Impacto</div>
          <h1 className="nc-h1" style={{ fontSize: 52, color: '#fff', margin: '0 0 20px', maxWidth: 720 }}>Resultados que vuelven al territorio</h1>
          <p style={{ fontSize: 18.5, lineHeight: 1.6, color: '#C7D6EC', maxWidth: 600, margin: 0 }}>Medimos cada kilo. Lo que recuperamos se traduce en menos relleno, más empleo local y suelos más fértiles para el Norte Grande.</p>
        </div>
      </section>

      {/* COUNTERS */}
      <section style={{ maxWidth: 1240, margin: '0 auto', padding: '80px 32px 60px' }}>
        <div className="nc-grid g4" style={{ gap: 22 }}>
          <Counter value="2450000" fmt="es" color="#99CC00" label="Kilos recuperados" />
          <Counter value="1200" fmt="es" delay={100} color="#0D47A1" label="Toneladas de compost" />
          <Counter value="14" delay={200} color="#0D47A1" label="Municipios aliados" />
          <Counter value="9800" fmt="es" delay={300} color="#0D47A1" label="Familias que reciclan" />
        </div>
      </section>

      {/* COMPOSICIÓN */}
      <section style={{ maxWidth: 1240, margin: '0 auto', padding: '50px 32px 100px' }}>
        <div className="nc-grid nc-collapse" style={{ gridTemplateColumns: '0.9fr 1.1fr', gap: 60, alignItems: 'center' }}>
          <div data-reveal="left">
            <span className="nc-eyebrow">Composición</span>
            <h2 className="nc-h2" style={{ fontSize: 36, margin: '16px 0 16px' }}>Qué recuperamos</h2>
            <p style={{ fontSize: 16, lineHeight: 1.62, color: 'var(--muted)', margin: '0 0 8px', maxWidth: 460 }}>Cada material sigue su propio camino dentro del ciclo: la fracción orgánica se composta y el plástico se peletiza para volver a ser producto. Todo, con trazabilidad de origen a destino.</p>
          </div>
          <div data-reveal="right" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            {COMPOSITION.map((m) => (
              <div key={m.label}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                  <span style={{ fontFamily: 'var(--disp)', fontWeight: 600, fontSize: 15, color: '#0A2750' }}>{m.label}</span>
                  <span style={{ fontFamily: 'var(--mono)', fontSize: 13, color: m.color, fontWeight: 700 }}>{m.pct}%</span>
                </div>
                <div style={{ height: 12, borderRadius: 999, background: '#EEF1F4', overflow: 'hidden' }}>
                  <div data-reveal="bar" style={{ width: `${m.pct * 2}%`, maxWidth: '100%', height: '100%', borderRadius: 999, background: m.color }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ALIADOS */}
      <section style={{ background: '#fff', borderTop: '1px solid #ECEFF3', borderBottom: '1px solid #ECEFF3' }}>
        <div style={{ maxWidth: 1240, margin: '0 auto', padding: '64px 32px' }}>
          <div data-reveal="up" style={{ textAlign: 'center', marginBottom: 36 }}>
            <span className="nc-eyebrow">Confían en nosotros</span>
          </div>
          <div className="nc-grid g3" style={{ gap: 16 }}>
            {Array.from({ length: 6 }).map((_, i) => (
              <span key={i} style={{ fontFamily: 'var(--mono)', fontSize: 11.5, color: '#B3BCC4', border: '1px dashed #D3DAE0', padding: '22px 10px', borderRadius: 12, textAlign: 'center' }}>LOGO 0{i + 1}</span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: '#0A2750' }}>
        <div style={{ maxWidth: 1240, margin: '0 auto', padding: '80px 32px', textAlign: 'center' }}>
          <h2 data-reveal="up" className="nc-h2" style={{ fontSize: 38, color: '#fff', margin: '0 0 16px' }}>Conocé el detalle de nuestro impacto</h2>
          <p data-reveal="up" data-reveal-delay="80" style={{ fontSize: 18, color: '#C7D6EC', maxWidth: 520, margin: '0 auto 30px' }}>Descargá el informe anual con la metodología y los resultados completos.</p>
          <div data-reveal="up" data-reveal-delay="160" style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
            <span style={{ fontFamily: 'var(--mono)', fontSize: 13, color: '#0A2750', background: '#99CC00', padding: '15px 28px', borderRadius: 999, cursor: 'pointer' }}>▸ Descargar informe (PDF)</span>
            <Link href="/contacto" className="nc-btn nc-btn-outline" style={{ fontSize: 15, padding: '13.5px 26px' }}>Hablar con el equipo</Link>
          </div>
        </div>
      </section>
    </div>
  );
}

function Counter({ value, label, color, fmt, delay }: { value: string; label: string; color: string; fmt?: string; delay?: number }) {
  return (
    <div data-reveal="up" {...(delay ? { 'data-reveal-delay': String(delay) } : {})} data-count={value} {...(fmt ? { 'data-fmt': fmt } : {})}
      className="nc-card" style={{ borderRadius: 20, padding: '32px 28px' }}>
      <div style={{ fontFamily: 'var(--disp)', fontWeight: 700, fontSize: 38, color, lineHeight: 1 }}>0</div>
      <div style={{ fontSize: 14.5, color: 'var(--muted)', marginTop: 8 }}>{label}</div>
    </div>
  );
}
