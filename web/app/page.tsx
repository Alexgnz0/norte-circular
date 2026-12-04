import Link from 'next/link';

export default function Home() {
  return (
    <div>
      {/* ===================== HERO ===================== */}
      <section style={{ position: 'relative', minHeight: 660, display: 'flex', alignItems: 'center', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: "url('/principal.jpg') center/cover" }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(100deg, rgba(8,33,68,.93) 0%, rgba(10,42,92,.78) 42%, rgba(12,60,90,.42) 78%, rgba(46,125,50,.18) 100%)' }} />
        <div style={{ position: 'relative', zIndex: 2, maxWidth: 1240, margin: '0 auto', padding: '70px 32px', width: '100%' }}>
          <div style={{ maxWidth: 720 }}>
            <div data-reveal="up" style={{ display: 'inline-flex', alignItems: 'center', gap: 9, background: 'rgba(153,204,0,.16)', border: '1px solid rgba(153,204,0,.45)', padding: '7px 15px', borderRadius: 999, marginBottom: 26 }}>
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#99CC00', boxShadow: '0 0 10px #99CC00' }} />
              <span style={{ fontFamily: 'var(--mono)', fontSize: 12, letterSpacing: 2, color: '#BEE36A', textTransform: 'uppercase' }}>Economía circular · Norte Grande</span>
            </div>
            <h1 data-reveal="up" data-reveal-delay="80" className="nc-h1" style={{ color: '#fff', margin: '0 0 22px' }}>
              Transformando residuos en <span style={{ background: 'linear-gradient(120deg, #BEE36A 0%, #99CC00 60%)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>recursos</span> para el Norte Grande.
            </h1>
            <p data-reveal="up" data-reveal-delay="160" style={{ fontSize: 19, lineHeight: 1.6, color: '#D6E2F0', maxWidth: 560, margin: '0 0 36px' }}>
              Gestión integral de residuos sólidos urbanos y desarrollo agropecuario. Cerramos el ciclo con trazabilidad: lo que para una ciudad es residuo, para el campo es nutriente.
            </p>
            <div data-reveal="up" data-reveal-delay="240" style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
              <Link href="/servicios-rsu" className="nc-btn nc-btn-lime">Conocé los servicios</Link>
              <Link href="/#comunidad" className="nc-btn nc-btn-outline">Sumate a la comunidad</Link>
            </div>
            <div data-reveal="up" data-reveal-delay="340" style={{ display: 'flex', gap: 40, marginTop: 54, flexWrap: 'wrap' }}>
              <Stat value="2450" fmt="es" suffix=" t" color="#99CC00" label="Recuperadas / año" />
              <div style={{ width: 1, background: 'rgba(255,255,255,.18)' }} />
              <Stat value="14" color="#fff" label="Municipios aliados" />
              <div style={{ width: 1, background: 'rgba(255,255,255,.18)' }} />
              <Stat value="850" color="#fff" label="Productores" />
            </div>
          </div>
        </div>
        <div style={{ position: 'absolute', bottom: 26, left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 7, zIndex: 2 }}>
          <span style={{ fontFamily: 'var(--mono)', fontSize: 10, letterSpacing: 2, color: 'rgba(255,255,255,.6)' }}>SCROLL</span>
          <span style={{ width: 7, height: 7, borderRight: '2px solid rgba(255,255,255,.7)', borderBottom: '2px solid rgba(255,255,255,.7)', transform: 'rotate(45deg)', animation: 'ncBob 1.8s ease-in-out infinite' }} />
        </div>
      </section>

      {/* ===================== TRUST STRIP ===================== */}
      <div style={{ background: '#fff', borderBottom: '1px solid #ECEFF3' }}>
        <div style={{ maxWidth: 1240, margin: '0 auto', padding: '22px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 24, flexWrap: 'wrap' }}>
          <span style={{ fontFamily: 'var(--mono)', fontSize: 12, letterSpacing: 1, color: '#8A97A2', textTransform: 'uppercase' }}>Al servicio de municipios y productores del Norte Grande</span>
          <div style={{ display: 'flex', gap: 14, alignItems: 'center', flexWrap: 'wrap' }}>
            {['MUNICIPIOS', 'GRANDES GENERADORES', 'CÁMARA AGRO', 'COOPERATIVAS'].map((t) => (
              <span key={t} style={{ fontFamily: 'var(--mono)', fontSize: 12, color: '#B3BCC4', border: '1px dashed #D3DAE0', padding: '9px 16px', borderRadius: 8 }}>{t}</span>
            ))}
          </div>
        </div>
      </div>

      {/* ===================== CONCEPTO / NOSOTROS ===================== */}
      <section id="nosotros" className="nc-section" style={{ maxWidth: 1240, margin: '0 auto' }}>
        <div style={{ padding: '0 32px' }}>
          <div data-reveal="up" style={{ textAlign: 'center', maxWidth: 720, margin: '0 auto 60px' }}>
            <span className="nc-eyebrow">Nuestro concepto</span>
            <h2 className="nc-h2" style={{ margin: '16px 0 18px' }}>Una identidad que nace de tres pilares</h2>
            <p className="nc-lead" style={{ margin: 0 }}>No gestionamos basura: activamos un sistema donde el territorio, el ciclo de los materiales y la comunidad trabajan juntos.</p>
          </div>
          <div className="nc-grid g3" style={{ gap: 26 }}>
            <ConceptCard delay={0} grad="linear-gradient(135deg, #0D47A1, #1565C0)" title="El Norte Grande" body="Escala regional y compromiso con el territorio. Pensamos el desarrollo socio-productivo del norte argentino como un solo sistema." />
            <ConceptCard delay={100} grad="linear-gradient(135deg, #2E7D32, #99CC00)" title="Economía circular" body="El residuo no es el final, sino el principio de un nuevo recurso: compost, material recuperado y producto final que vuelve al territorio." />
            <ConceptCard delay={200} grad="linear-gradient(135deg, #1565C0, #2E7D32)" title="Cercanía y comunidad" body="Sacamos la gestión de residuos del plano frío y burocrático y la acercamos a escuelas, productores y vecinos de forma participativa." />
          </div>
        </div>
      </section>

      {/* ===================== SERVICIOS ===================== */}
      <section id="servicios" style={{ background: '#fff', borderTop: '1px solid #ECEFF3', borderBottom: '1px solid #ECEFF3' }}>
        <div className="nc-section" style={{ maxWidth: 1240, margin: '0 auto', padding: 0 }}>
          <div style={{ padding: '0 32px' }}>
            <div data-reveal="up" style={{ marginBottom: 56 }}>
              <span className="nc-eyebrow">Qué hacemos</span>
              <h2 className="nc-h2" style={{ maxWidth: 620 }}>Dos servicios, un mismo ciclo</h2>
            </div>

            {/* RSU */}
            <div className="nc-grid g2 nc-collapse" style={{ gap: 56, alignItems: 'center', marginBottom: 64 }}>
              <div data-reveal="left" style={{ position: 'relative', borderRadius: 22, overflow: 'hidden', aspectRatio: '4 / 3', background: "url('/municipio.jpg') center/cover" }} />
              <div data-reveal="right">
                <div className="nc-pill-tag" style={{ background: '#EBF1FB', padding: '7px 14px', marginBottom: 18 }}>
                  <span style={{ width: 16, height: 16, border: '2.5px solid #0D47A1', borderRadius: 4 }} />
                  <span style={{ fontFamily: 'var(--mono)', fontSize: 11.5, letterSpacing: 1.5, color: '#0D47A1', textTransform: 'uppercase' }}>Municipios</span>
                </div>
                <h3 className="nc-h3" style={{ fontSize: 30, lineHeight: 1.15, margin: '0 0 14px' }}>Servicios RSU</h3>
                <p style={{ fontSize: 16.5, lineHeight: 1.62, color: 'var(--muted)', margin: '0 0 22px' }}>Tomamos el control de la gestión de residuos sólidos urbanos del municipio: recolección, clasificación, tratamiento y valorización, con infraestructura propia y trazabilidad de cada kilo.</p>
                <Bullets color="#99CC00" items={['Red de nodos centrales y satélites', 'Plantas de clasificación y valorización', 'Trazabilidad y créditos verdes']} />
                <Link href="/servicios-rsu" className="nc-link-arrow" style={{ color: '#0D47A1' }}>Ver servicios para municipios <span style={{ fontSize: 18 }}>→</span></Link>
              </div>
            </div>

            {/* AGRO */}
            <div className="nc-grid g2 nc-collapse" style={{ gap: 56, alignItems: 'center' }}>
              <div data-reveal="left" style={{ order: 2 }}>
                <div className="nc-pill-tag" style={{ background: '#ECF6EC', padding: '7px 14px', marginBottom: 18 }}>
                  <span style={{ width: 15, height: 15, border: '2.5px solid #2E7D32', borderRadius: '50%', borderRightColor: 'transparent', transform: 'rotate(-45deg)' }} />
                  <span style={{ fontFamily: 'var(--mono)', fontSize: 11.5, letterSpacing: 1.5, color: '#2E7D32', textTransform: 'uppercase' }}>Productores</span>
                </div>
                <h3 className="nc-h3" style={{ fontSize: 30, lineHeight: 1.15, margin: '0 0 14px' }}>Desarrollo agropecuario</h3>
                <p style={{ fontSize: 16.5, lineHeight: 1.62, color: 'var(--muted)', margin: '0 0 22px' }}>Cerramos el ciclo devolviendo nutrientes a la tierra. Producimos compost y enmiendas orgánicas de calidad y damos servicios de campo al productor del Norte Grande.</p>
                <Bullets color="#2E7D32" items={['Compost y enmiendas orgánicas', 'Asesoría y aplicación en campo', 'Mejora de suelos y rendimiento sostenible']} />
                <Link href="/agropecuario" className="nc-link-arrow" style={{ color: '#2E7D32' }}>Ver desarrollo agropecuario <span style={{ fontSize: 18 }}>→</span></Link>
              </div>
              <div data-reveal="right" style={{ order: 1, position: 'relative', borderRadius: 22, overflow: 'hidden', aspectRatio: '4 / 3', background: 'repeating-linear-gradient(135deg, #DFE8DC 0 14px, #E9F0E6 14px 28px)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ fontFamily: 'var(--mono)', fontSize: 12, color: '#7C8A96', background: '#fff', padding: '9px 16px', borderRadius: 999, boxShadow: '0 2px 10px rgba(0,0,0,.06)' }}>FOTO · compost / campo productivo</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== CICLO ===================== */}
      <section style={{ background: 'linear-gradient(180deg, #F3F7EE 0%, #FAFAFA 100%)' }}>
        <div className="nc-section" style={{ maxWidth: 1240, margin: '0 auto', padding: 0 }}>
          <div style={{ padding: '0 32px' }}>
            <div data-reveal="up" style={{ textAlign: 'center', maxWidth: 680, margin: '0 auto 58px' }}>
              <span className="nc-eyebrow">El ciclo</span>
              <h2 className="nc-h2">Donde el residuo es el principio</h2>
            </div>
            <div className="nc-grid g5" style={{ gap: 12, alignItems: 'stretch' }}>
              <CycleStep n="01" title="Recolección" body="Retiro diferenciado en municipios y origen." />
              <CycleStep n="02" title="Clasificación" body="Separación y valorización de materiales." />
              <CycleStep n="03" title="Industrialización" body="Peletizado de plástico y compostaje." />
              <CycleStep n="04" title="Producto final" body="Madera plástica, techos PVC y enmiendas." />
              <CycleStep n="05" title="De vuelta al territorio" body="Vivienda, obra pública y campo. El ciclo recomienza." highlight />
            </div>
          </div>
        </div>
      </section>

      {/* ===================== IMPACTO ===================== */}
      <section id="impacto" style={{ background: '#0A2750', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: -120, right: -80, width: 380, height: 380, borderRadius: '50%', background: 'radial-gradient(circle, rgba(153,204,0,.18), transparent 70%)' }} />
        <div style={{ maxWidth: 1240, margin: '0 auto', padding: '96px 32px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 24, flexWrap: 'wrap', marginBottom: 52 }}>
            <div data-reveal="up">
              <span className="nc-eyebrow eco">Nuestro impacto</span>
              <h2 className="nc-h2" style={{ color: '#fff', maxWidth: 560 }}>Resultados que vuelven al territorio</h2>
            </div>
            <Link data-reveal="up" href="/impacto" className="nc-btn nc-btn-lime" style={{ padding: '13px 24px', fontSize: 15.5, boxShadow: 'none' }}>Ver informe de impacto</Link>
          </div>
          <div className="nc-grid g4" style={{ gap: 20 }}>
            <ImpactStat value="2450000" fmt="es" color="#99CC00" label="Kilos recuperados" />
            <ImpactStat value="1200" fmt="es" delay={100} color="#fff" label="Toneladas de compost" />
            <ImpactStat value="14" delay={200} color="#fff" label="Municipios aliados" />
            <ImpactStat value="9800" fmt="es" delay={300} color="#fff" label="Familias que reciclan" />
          </div>
        </div>
      </section>

      {/* ===================== COMUNIDAD ===================== */}
      <section id="comunidad" className="nc-section" style={{ maxWidth: 1240, margin: '0 auto' }}>
        <div style={{ padding: '0 32px' }}>
          <div className="nc-grid nc-collapse" style={{ gridTemplateColumns: '0.85fr 1fr', gap: 64, alignItems: 'center' }}>
            <div data-reveal="left" style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}>
              <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 50% 40%, rgba(153,204,0,.16), transparent 65%)' }} />
              <div style={{ position: 'relative', width: 280, background: '#fff', borderRadius: 36, border: '1px solid #ECEFF3', boxShadow: '0 30px 70px rgba(10,39,80,.16)', padding: '16px 14px 22px', animation: 'ncFloat 5s ease-in-out infinite' }}>
                <div style={{ height: 6, width: 80, background: '#E7EDE2', borderRadius: 999, margin: '6px auto 16px' }} />
                <div style={{ background: 'linear-gradient(150deg, #2E7D32, #1565C0)', borderRadius: 22, padding: 20, color: '#fff', marginBottom: 12 }}>
                  <div style={{ fontFamily: 'var(--mono)', fontSize: 10, letterSpacing: 1, color: 'rgba(255,255,255,.7)' }}>KILOS RECUPERADOS</div>
                  <div style={{ fontFamily: 'var(--disp)', fontWeight: 700, fontSize: 34, marginTop: 4 }}>128 kg</div>
                  <div style={{ fontSize: 12, color: 'rgba(255,255,255,.8)', marginTop: 2 }}>+12% este mes</div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 12 }}>
                  <div style={{ background: '#F3F7EE', borderRadius: 16, padding: 14 }}><div style={{ fontFamily: 'var(--disp)', fontWeight: 700, fontSize: 20, color: '#2E7D32' }}>1.240</div><div style={{ fontSize: 11, color: '#6B7A85' }}>Puntos</div></div>
                  <div style={{ background: '#EBF1FB', borderRadius: 16, padding: 14 }}><div style={{ fontFamily: 'var(--disp)', fontWeight: 700, fontSize: 20, color: '#0D47A1' }}>Mar</div><div style={{ fontSize: 11, color: '#6B7A85' }}>Próximo retiro</div></div>
                </div>
                <div style={{ background: '#fff', border: '1px solid #ECEFF3', borderRadius: 16, padding: '13px 14px', display: 'flex', alignItems: 'center', gap: 11 }}>
                  <span style={{ width: 34, height: 34, borderRadius: 10, background: '#99CC00', flex: 'none' }} />
                  <div><div style={{ fontFamily: 'var(--disp)', fontWeight: 600, fontSize: 13.5, color: '#0A2750' }}>Programá tu retiro</div><div style={{ fontSize: 11.5, color: '#8A97A2' }}>Cronograma local</div></div>
                </div>
              </div>
            </div>
            <div data-reveal="right">
              <span className="nc-eyebrow">Comunidad</span>
              <h2 className="nc-h2" style={{ fontSize: 40, margin: '16px 0 18px' }}>Reciclá, sumá puntos y transformá tu barrio</h2>
              <p style={{ fontSize: 17, lineHeight: 1.62, color: 'var(--muted)', margin: '0 0 30px', maxWidth: 480 }}>Una plataforma de marca blanca para cada municipio: programás retiros, ves los kilos que recuperás y ganás beneficios por separar bien en origen. Pensada para vecinos, escuelas y clubes de la región.</p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '18px 28px', marginBottom: 32 }}>
                <Feature bg="#EBF1FB" title="Cronograma de retiros" body="Sabé cuándo pasa la recolección en tu zona." />
                <Feature bg="#ECF6EC" title="Kilos e impacto" body="Visualizá tu aporte ambiental real." />
                <Feature bg="#F3F7EE" title="Puntos y recompensas" body="Beneficios por separar bien en origen." />
                <Feature bg="#EBF1FB" title="Escuelas y clubes" body="Programa educativo: la movida sustentable." />
              </div>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <span style={{ fontFamily: 'var(--mono)', fontSize: 12, color: '#7C8A96', border: '1px dashed #D3DAE0', padding: '11px 18px', borderRadius: 10 }}>▸ App Store</span>
                <span style={{ fontFamily: 'var(--mono)', fontSize: 12, color: '#7C8A96', border: '1px dashed #D3DAE0', padding: '11px 18px', borderRadius: 10 }}>▸ Google Play</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== LICITACIONES ===================== */}
      <section id="licitaciones" style={{ background: '#fff', borderTop: '1px solid #ECEFF3' }}>
        <div className="nc-section" style={{ maxWidth: 1240, margin: '0 auto', padding: 0 }}>
          <div style={{ padding: '0 32px' }}>
            <div data-reveal="up" style={{ textAlign: 'center', maxWidth: 640, margin: '0 auto 52px' }}>
              <span className="nc-eyebrow">Licitaciones y alianzas</span>
              <h2 className="nc-h2">Trabajemos juntos</h2>
            </div>
            <div className="nc-grid g2 nc-collapse" style={{ gap: 26 }}>
              <div data-reveal="left" style={{ borderRadius: 22, padding: '40px 36px', background: 'linear-gradient(150deg, #0D47A1, #0A2750)', color: '#fff' }}>
                <div style={{ width: 52, height: 52, borderRadius: 14, background: 'rgba(255,255,255,.14)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 22 }}><span style={{ width: 20, height: 20, border: '3px solid #fff', borderRadius: 5 }} /></div>
                <h3 className="nc-h3" style={{ color: '#fff', fontSize: 24, margin: '0 0 12px' }}>Sos municipio</h3>
                <p style={{ fontSize: 15.5, lineHeight: 1.6, color: '#C7D6EC', margin: '0 0 24px' }}>Diseñamos soluciones de gestión de RSU a la medida de tu localidad, con propuestas técnicas para licitaciones y convenios.</p>
                <Link href="/contacto" className="nc-btn nc-btn-lime" style={{ padding: '12px 22px', fontSize: 15, boxShadow: 'none' }}>Solicitar propuesta</Link>
              </div>
              <div data-reveal="right" style={{ borderRadius: 22, padding: '40px 36px', background: 'linear-gradient(150deg, #2E7D32, #1B5E20)', color: '#fff' }}>
                <div style={{ width: 52, height: 52, borderRadius: 14, background: 'rgba(255,255,255,.14)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 22 }}><span style={{ width: 20, height: 20, border: '3px solid #fff', borderRadius: '50%', borderRightColor: 'transparent', transform: 'rotate(-45deg)' }} /></div>
                <h3 className="nc-h3" style={{ color: '#fff', fontSize: 24, margin: '0 0 12px' }}>Sos productor</h3>
                <p style={{ fontSize: 15.5, lineHeight: 1.6, color: '#DCEFD9', margin: '0 0 24px' }}>Accedé a compost y enmiendas orgánicas de calidad y a servicios de campo que mejoran tus suelos de forma sostenible.</p>
                <Link href="/agropecuario" className="nc-btn nc-btn-limegreen" style={{ padding: '12px 22px', fontSize: 15, boxShadow: 'none' }}>Ver productos</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== CTA FINAL ===================== */}
      <section style={{ background: 'linear-gradient(120deg, #99CC00 0%, #2E7D32 55%, #0D47A1 100%)', position: 'relative', overflow: 'hidden' }}>
        <div style={{ maxWidth: 1240, margin: '0 auto', padding: '92px 32px', textAlign: 'center', position: 'relative', zIndex: 2 }}>
          <h2 data-reveal="up" className="nc-h2" style={{ fontSize: 46, color: '#fff', margin: '0 0 18px' }}>Transformemos juntos el Norte Grande</h2>
          <p data-reveal="up" data-reveal-delay="80" style={{ fontSize: 18.5, lineHeight: 1.6, color: 'rgba(255,255,255,.92)', maxWidth: 560, margin: '0 auto 34px' }}>Sumate como municipio, productor, vecino o aliado. El próximo recurso empieza con una conversación.</p>
          <div data-reveal="up" data-reveal-delay="160" style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/contacto" className="nc-btn nc-btn-white">Contactar al equipo</Link>
            <Link href="/#comunidad" className="nc-btn nc-btn-outline">Descargar la app</Link>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ---------- helpers ---------- */
function Stat({ value, label, color, fmt, suffix }: { value: string; label: string; color: string; fmt?: string; suffix?: string }) {
  return (
    <div>
      <div style={{ fontFamily: 'var(--disp)', fontWeight: 700, fontSize: 32, color, lineHeight: 1 }}>
        <span data-count={value} {...(fmt ? { 'data-fmt': fmt } : {})}>0</span>{suffix}
      </div>
      <div style={{ fontFamily: 'var(--mono)', fontSize: 11.5, letterSpacing: 1, color: '#AFC2DA', textTransform: 'uppercase', marginTop: 6 }}>{label}</div>
    </div>
  );
}

function ImpactStat({ value, label, color, fmt, delay }: { value: string; label: string; color: string; fmt?: string; delay?: number }) {
  return (
    <div data-reveal="up" {...(delay ? { 'data-reveal-delay': String(delay) } : {})} data-count={value} {...(fmt ? { 'data-fmt': fmt } : {})}
      style={{ background: 'rgba(255,255,255,.05)', border: '1px solid rgba(255,255,255,.1)', borderRadius: 20, padding: '34px 28px' }}>
      <div style={{ fontFamily: 'var(--disp)', fontWeight: 700, fontSize: 40, color, lineHeight: 1 }}>0</div>
      <div style={{ fontFamily: 'var(--body)', fontSize: 14.5, color: '#AFC2DA', marginTop: 10 }}>{label}</div>
    </div>
  );
}

function ConceptCard({ delay, grad, title, body }: { delay: number; grad: string; title: string; body: string }) {
  return (
    <div data-reveal="up" {...(delay ? { 'data-reveal-delay': String(delay) } : {})} className="nc-card nc-card-hover" style={{ padding: '34px 30px' }}>
      <div style={{ width: 56, height: 56, borderRadius: 15, background: grad, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 22 }}>
        <span style={{ width: 22, height: 22, border: '3px solid #fff', borderRadius: 6 }} />
      </div>
      <h3 className="nc-h3" style={{ fontSize: 22, margin: '0 0 10px' }}>{title}</h3>
      <p style={{ fontSize: 15.5, lineHeight: 1.62, color: 'var(--muted)', margin: 0 }}>{body}</p>
    </div>
  );
}

function CycleStep({ n, title, body, highlight }: { n: string; title: string; body: string; highlight?: boolean }) {
  return (
    <div data-reveal="up" style={{ background: highlight ? 'linear-gradient(150deg, #2E7D32, #1565C0)' : '#fff', border: highlight ? 'none' : '1px solid #E7EDE2', borderRadius: 18, padding: '26px 20px', textAlign: 'center' }}>
      <div style={{ fontFamily: 'var(--mono)', fontSize: 12, color: highlight ? '#BEE36A' : '#99CC00', fontWeight: 700, marginBottom: 12 }}>{n}</div>
      <h4 style={{ fontFamily: 'var(--disp)', fontSize: 16, color: highlight ? '#fff' : '#0A2750', margin: '0 0 6px' }}>{title}</h4>
      <p style={{ fontSize: 13, lineHeight: 1.5, color: highlight ? '#D6E2F0' : '#6B7A85', margin: 0 }}>{body}</p>
    </div>
  );
}

function Bullets({ items, color }: { items: string[]; color: string }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 26 }}>
      {items.map((t) => (
        <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 15.5, color: '#38474F' }}>
          <span style={{ width: 7, height: 7, borderRadius: '50%', background: color, flex: 'none' }} />{t}
        </div>
      ))}
    </div>
  );
}

function Feature({ bg, title, body }: { bg: string; title: string; body: string }) {
  return (
    <div style={{ display: 'flex', gap: 13, alignItems: 'flex-start' }}>
      <span style={{ width: 38, height: 38, borderRadius: 11, background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}>
        <span style={{ width: 14, height: 14, borderRadius: 5, background: '#0D47A1' }} />
      </span>
      <div>
        <div style={{ fontFamily: 'var(--disp)', fontWeight: 600, fontSize: 15.5, color: '#0A2750' }}>{title}</div>
        <div style={{ fontSize: 13.5, color: '#6B7A85', lineHeight: 1.5 }}>{body}</div>
      </div>
    </div>
  );
}
