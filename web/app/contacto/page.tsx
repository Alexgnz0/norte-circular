import Link from 'next/link';
import ContactForm from '@/components/ContactForm';

export const metadata = { title: 'Contacto — Norte Circular' };

export default function Contacto() {
  return (
    <div>
      {/* HERO */}
      <section style={{ background: 'linear-gradient(120deg, #0A2750 0%, #0D47A1 60%, #2E7D32 130%)', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: -90, right: -50, width: 340, height: 340, borderRadius: '50%', background: 'radial-gradient(circle, rgba(153,204,0,.18), transparent 70%)' }} />
        <div style={{ maxWidth: 1240, margin: '0 auto', padding: '80px 32px 70px', position: 'relative', zIndex: 2 }}>
          <div style={{ fontFamily: 'var(--mono)', fontSize: 12, letterSpacing: 1, color: '#8FB0DA', marginBottom: 20 }}><Link href="/" style={{ color: '#8FB0DA', textDecoration: 'none' }}>Inicio</Link> / Contacto</div>
          <h1 className="nc-h1" style={{ fontSize: 50, color: '#fff', margin: '0 0 18px', maxWidth: 680 }}>Transformemos juntos el Norte Grande</h1>
          <p style={{ fontSize: 18.5, lineHeight: 1.6, color: '#C7D6EC', maxWidth: 560, margin: 0 }}>Sos municipio, productor, vecino o aliado: contanos qué necesitás y nuestro equipo te responde a la brevedad.</p>
        </div>
      </section>

      {/* FORM + INFO */}
      <section style={{ maxWidth: 1240, margin: '0 auto', padding: '80px 32px' }}>
        <div className="nc-grid nc-collapse" style={{ gridTemplateColumns: '1.3fr 0.85fr', gap: 48, alignItems: 'start' }}>
          <ContactForm />
          <div data-reveal="right" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ background: '#fff', border: '1px solid #ECEFF3', borderRadius: 18, padding: 24 }}>
              <div style={{ fontFamily: 'var(--mono)', fontSize: 11, letterSpacing: 1.5, color: '#2E7D32', textTransform: 'uppercase', marginBottom: 14 }}>Contacto directo</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 13 }}>
                <InfoRow bg="#EBF1FB" text="info@nortecircular.coop" />
                <InfoRow bg="#ECF6EC" text="+54 385 XXX XXXX" />
                <InfoRow bg="#F3F7EE" text="Santiago del Estero, Norte Grande" />
              </div>
            </div>
            <div style={{ position: 'relative', borderRadius: 18, overflow: 'hidden', height: 180, background: 'repeating-linear-gradient(135deg, #E3E8EC 0 14px, #EDF1F4 14px 28px)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ fontFamily: 'var(--mono)', fontSize: 11.5, color: '#7C8A96', background: '#fff', padding: '8px 14px', borderRadius: 999, boxShadow: '0 2px 8px rgba(0,0,0,.06)' }}>MAPA · ubicación</span>
            </div>
            <div style={{ background: 'linear-gradient(150deg, #0D47A1, #2E7D32)', borderRadius: 18, padding: '22px 24px', color: '#fff' }}>
              <div style={{ fontFamily: 'var(--disp)', fontWeight: 700, fontSize: 17, marginBottom: 6 }}>Horario de atención</div>
              <div style={{ fontSize: 14, color: '#DCE8FA', lineHeight: 1.6 }}>Lunes a viernes · 8:00 a 17:00<br />Respondemos consultas web en 48 h hábiles.</div>
            </div>
          </div>
        </div>
      </section>

      {/* QUICK PATHS */}
      <section style={{ background: '#fff', borderTop: '1px solid #ECEFF3' }}>
        <div style={{ maxWidth: 1240, margin: '0 auto', padding: '80px 32px' }}>
          <div data-reveal="up" style={{ textAlign: 'center', maxWidth: 560, margin: '0 auto 44px' }}>
            <span className="nc-eyebrow">Caminos rápidos</span>
            <h2 className="nc-h2" style={{ fontSize: 32, margin: '14px 0 0' }}>¿Por dónde querés empezar?</h2>
          </div>
          <div className="nc-grid g3" style={{ gap: 22 }}>
            <QuickPath href="/servicios-rsu" bg="#EBF1FB" title="Soy municipio" body="Conocé los servicios de gestión de RSU." />
            <QuickPath href="/agropecuario" bg="#ECF6EC" title="Soy productor" body="Compost, enmiendas y servicios de campo." delay={100} />
            <QuickPath href="/#comunidad" bg="#F3F7EE" title="Soy vecino" body="Sumate a la comunidad que recicla." delay={200} />
          </div>
        </div>
      </section>
    </div>
  );
}

function InfoRow({ bg, text }: { bg: string; text: string }) {
  return (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      <span style={{ width: 36, height: 36, borderRadius: 10, background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}>
        <span style={{ width: 12, height: 12, borderRadius: 4, background: '#0D47A1' }} />
      </span>
      <span style={{ fontSize: 14.5, color: '#38474F' }}>{text}</span>
    </div>
  );
}

function QuickPath({ href, bg, title, body, delay }: { href: string; bg: string; title: string; body: string; delay?: number }) {
  return (
    <Link data-reveal="up" {...(delay ? { 'data-reveal-delay': String(delay) } : {})} href={href} className="nc-card-hover" style={{ textDecoration: 'none', background: '#FAFAFA', border: '1px solid #ECEFF3', borderRadius: 20, padding: '30px 28px', display: 'block', transition: 'transform .25s, box-shadow .25s' }}>
      <div style={{ width: 46, height: 46, borderRadius: 12, background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16 }}>
        <span style={{ width: 16, height: 16, border: '2.5px solid #0D47A1', borderRadius: 4 }} />
      </div>
      <h3 className="nc-h3" style={{ fontSize: 18, margin: '0 0 7px' }}>{title}</h3>
      <p style={{ fontSize: 14, lineHeight: 1.55, color: '#6B7A85', margin: 0 }}>{body}</p>
    </Link>
  );
}
