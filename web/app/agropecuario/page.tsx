import Link from 'next/link';

export const metadata = { title: 'Desarrollo Agropecuario — Norte Circular' };

const PRODUCTS = [
  { title: 'Compost premium', body: 'Enmienda estabilizada y madura, rica en materia orgánica para recuperar la estructura del suelo.', tags: ['Granel', 'Bolsa 25kg'], ph: 'FOTO · compost' },
  { title: 'Enmiendas orgánicas', body: 'Mejoradores de suelo formulados según el cultivo y la región, con análisis de calidad por lote.', tags: ['A medida', 'Certificado'], ph: 'FOTO · enmienda' },
  { title: 'Sustratos y mezclas', body: 'Para viveros, huertas y producción intensiva. Liviano, aireado y con nutrientes disponibles.', tags: ['Vivero', 'Huerta'], ph: 'FOTO · sustrato' },
];

export default function Agropecuario() {
  return (
    <div>
      {/* HERO */}
      <section style={{ background: 'linear-gradient(120deg, #1B5E20 0%, #2E7D32 60%, #5A9A1E 100%)', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', bottom: -120, left: -60, width: 380, height: 380, borderRadius: '50%', background: 'radial-gradient(circle, rgba(190,227,106,.22), transparent 70%)' }} />
        <div style={{ maxWidth: 1240, margin: '0 auto', padding: '84px 32px 76px', position: 'relative', zIndex: 2 }}>
          <div style={{ fontFamily: 'var(--mono)', fontSize: 12, letterSpacing: 1, color: '#C7E6B8', marginBottom: 22 }}><Link href="/" style={{ color: '#C7E6B8', textDecoration: 'none' }}>Inicio</Link> / Desarrollo Agropecuario</div>
          <div className="nc-pill-tag" style={{ background: 'rgba(255,255,255,.14)', border: '1px solid rgba(255,255,255,.32)', padding: '7px 14px', marginBottom: 20 }}>
            <span style={{ width: 14, height: 14, border: '2.5px solid #fff', borderRadius: '50%', borderRightColor: 'transparent', transform: 'rotate(-45deg)' }} />
            <span style={{ fontFamily: 'var(--mono)', fontSize: 11.5, letterSpacing: 1.5, color: '#fff', textTransform: 'uppercase' }}>Para productores</span>
          </div>
          <h1 className="nc-h1" style={{ fontSize: 50, color: '#fff', margin: '0 0 20px', maxWidth: 780 }}>Del residuo al recurso: nutrientes que vuelven a la tierra</h1>
          <p style={{ fontSize: 18.5, lineHeight: 1.6, color: '#E2F2D9', maxWidth: 600, margin: '0 0 32px' }}>Producimos compost y enmiendas orgánicas de calidad y brindamos servicios de campo para mejorar tus suelos de forma sostenible. Trazamos también tus residuos plásticos para tu huella y tus créditos verdes.</p>
          <Link href="/contacto" className="nc-btn nc-btn-limegreen">Consultar disponibilidad</Link>
        </div>
      </section>

      {/* PRODUCTOS */}
      <section className="nc-section" style={{ maxWidth: 1240, margin: '0 auto' }}>
        <div style={{ padding: '0 32px' }}>
          <div data-reveal="up" style={{ marginBottom: 52, maxWidth: 620 }}>
            <span className="nc-eyebrow">Nuestros productos</span>
            <h2 className="nc-h2" style={{ fontSize: 40 }}>Materia orgánica que rinde</h2>
          </div>
          <div className="nc-grid g3" style={{ gap: 24 }}>
            {PRODUCTS.map((p, i) => (
              <div key={p.title} data-reveal="up" {...(i ? { 'data-reveal-delay': String(i * 100) } : {})} className="nc-card nc-card-hover" style={{ overflow: 'hidden' }}>
                <div style={{ aspectRatio: '16 / 10', background: 'repeating-linear-gradient(135deg, #DFE8DC 0 14px, #E9F0E6 14px 28px)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <span style={{ fontFamily: 'var(--mono)', fontSize: 11, color: '#7C8A96', background: '#fff', padding: '7px 13px', borderRadius: 999 }}>{p.ph}</span>
                </div>
                <div style={{ padding: '26px 26px 30px' }}>
                  <h3 className="nc-h3" style={{ fontSize: 21, margin: '0 0 9px' }}>{p.title}</h3>
                  <p style={{ fontSize: 14.5, lineHeight: 1.6, color: 'var(--muted)', margin: '0 0 16px' }}>{p.body}</p>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    {p.tags.map((t) => <span key={t} style={{ fontFamily: 'var(--mono)', fontSize: 11, color: '#2E7D32', background: '#ECF6EC', padding: '5px 11px', borderRadius: 999 }}>{t}</span>)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICIOS DE CAMPO */}
      <section style={{ background: 'linear-gradient(180deg, #F3F7EE 0%, #FAFAFA 100%)' }}>
        <div style={{ maxWidth: 1240, margin: '0 auto', padding: '96px 32px' }}>
          <div className="nc-grid g2 nc-collapse" style={{ gap: 56, alignItems: 'center' }}>
            <div data-reveal="left">
              <span className="nc-eyebrow">Servicios de campo</span>
              <h2 className="nc-h2" style={{ fontSize: 36, margin: '16px 0 24px' }}>Acompañamos al productor en cada etapa</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <FieldRow title="Análisis de suelo" body="Diagnóstico de fertilidad para definir la enmienda y dosis correctas." />
                <FieldRow title="Asesoría agronómica" body="Plan de fertilización orgánica adaptado a tu cultivo y temporada." />
                <FieldRow title="Aplicación y logística" body="Entrega y distribución en campo en toda la región del Norte Grande." />
              </div>
            </div>
            <div data-reveal="right" style={{ position: 'relative', borderRadius: 22, overflow: 'hidden', aspectRatio: '3 / 4', background: 'repeating-linear-gradient(135deg, #DFE8DC 0 14px, #E9F0E6 14px 28px)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ fontFamily: 'var(--mono)', fontSize: 12, color: '#7C8A96', background: '#fff', padding: '9px 16px', borderRadius: 999, boxShadow: '0 2px 10px rgba(0,0,0,.06)' }}>FOTO · campo / aplicación</span>
            </div>
          </div>
        </div>
      </section>

      {/* BENEFICIOS */}
      <section className="nc-section" style={{ maxWidth: 1240, margin: '0 auto' }}>
        <div style={{ padding: '0 32px' }}>
          <div data-reveal="up" style={{ textAlign: 'center', maxWidth: 640, margin: '0 auto 52px' }}>
            <span className="nc-eyebrow">Por qué orgánico</span>
            <h2 className="nc-h2" style={{ fontSize: 40 }}>Suelos vivos, producción sostenible</h2>
          </div>
          <div className="nc-grid g4" style={{ gap: 22 }}>
            <BenStat prefix="+" value="30" suffix="%" label="Más retención de agua en suelo" />
            <BenStat prefix="-" value="40" suffix="%" delay={100} label="Menos fertilizante sintético" />
            <BenStat value="100" suffix="%" delay={200} label="Origen trazable y local" />
            <BenStat value="12" delay={300} label="Meses de proceso controlado" />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: 'linear-gradient(120deg, #2E7D32 0%, #1B5E20 100%)' }}>
        <div style={{ maxWidth: 1240, margin: '0 auto', padding: '80px 32px', textAlign: 'center' }}>
          <h2 data-reveal="up" className="nc-h2" style={{ fontSize: 40, color: '#fff', margin: '0 0 16px' }}>Sumá materia orgánica a tu producción</h2>
          <p data-reveal="up" data-reveal-delay="80" style={{ fontSize: 18, color: 'rgba(255,255,255,.92)', maxWidth: 540, margin: '0 auto 30px' }}>Pedí asesoramiento y cotización de compost y enmiendas para tu campo.</p>
          <Link data-reveal="up" data-reveal-delay="160" href="/contacto" className="nc-btn nc-btn-limegreen">Consultar al equipo agro</Link>
        </div>
      </section>
    </div>
  );
}

function FieldRow({ title, body }: { title: string; body: string }) {
  return (
    <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start', background: '#fff', border: '1px solid #E7EDE2', borderRadius: 16, padding: '18px 20px' }}>
      <span style={{ width: 40, height: 40, borderRadius: 11, background: '#ECF6EC', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}>
        <span style={{ width: 15, height: 15, borderRadius: '50%', background: '#2E7D32' }} />
      </span>
      <div>
        <div style={{ fontFamily: 'var(--disp)', fontWeight: 600, fontSize: 16.5, color: '#0A2750' }}>{title}</div>
        <div style={{ fontSize: 14, color: '#6B7A85', lineHeight: 1.55 }}>{body}</div>
      </div>
    </div>
  );
}

function BenStat({ prefix, value, suffix, label, delay }: { prefix?: string; value: string; suffix?: string; label: string; delay?: number }) {
  return (
    <div data-reveal="up" {...(delay ? { 'data-reveal-delay': String(delay) } : {})} style={{ textAlign: 'center', padding: 10 }}>
      <div style={{ fontFamily: 'var(--disp)', fontWeight: 700, fontSize: 40, color: '#2E7D32' }}>{prefix}<span data-count={value}>0</span>{suffix}</div>
      <div style={{ fontSize: 14.5, color: 'var(--muted)', marginTop: 8, lineHeight: 1.5 }}>{label}</div>
    </div>
  );
}
