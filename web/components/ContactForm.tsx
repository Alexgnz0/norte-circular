'use client';

import { useState } from 'react';

const TIPOS = ['Municipio', 'Productor', 'Vecino', 'Aliado'] as const;
type Tipo = (typeof TIPOS)[number];

export default function ContactForm() {
  const [tipo, setTipo] = useState<Tipo>('Municipio');
  const [form, setForm] = useState({ nombre: '', email: '', org: '', mensaje: '' });
  const [errors, setErrors] = useState<{ nombre?: string; email?: string; mensaje?: string }>({});
  const [sent, setSent] = useState(false);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = () => {
    const errs: typeof errors = {};
    if (!form.nombre.trim()) errs.nombre = 'Ingresá tu nombre';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Email inválido';
    if (!form.mensaje.trim()) errs.mensaje = 'Contanos en qué podemos ayudarte';
    setErrors(errs);
    if (Object.keys(errs).length === 0) setSent(true);
  };

  const reset = () => {
    setForm({ nombre: '', email: '', org: '', mensaje: '' });
    setErrors({});
    setSent(false);
  };

  const tipoBtn = (t: Tipo): React.CSSProperties => ({
    fontFamily: 'var(--body)', fontWeight: 700, fontSize: 14, cursor: 'pointer',
    padding: '10px 18px', borderRadius: 999,
    border: tipo === t ? '1.5px solid #0D47A1' : '1.5px solid #E2E7EC',
    background: tipo === t ? '#EBF1FB' : '#fff',
    color: tipo === t ? '#0D47A1' : '#46535F', transition: 'all .18s',
  });

  if (sent) {
    return (
      <div data-reveal="left" style={{ background: '#fff', border: '1px solid #ECEFF3', borderRadius: 24, padding: 40, boxShadow: '0 18px 44px rgba(10,39,80,.06)' }}>
        <div style={{ textAlign: 'center', padding: '30px 10px' }}>
          <div style={{ width: 76, height: 76, borderRadius: '50%', background: '#ECF6EC', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 22px' }}>
            <span style={{ width: 26, height: 14, borderLeft: '4px solid #2E7D32', borderBottom: '4px solid #2E7D32', transform: 'rotate(-45deg)', marginTop: -6 }} />
          </div>
          <h2 style={{ fontFamily: 'var(--disp)', fontWeight: 700, fontSize: 27, color: '#0A2750', margin: '0 0 10px' }}>¡Gracias, {form.nombre || 'equipo'}!</h2>
          <p style={{ fontSize: 16, lineHeight: 1.6, color: 'var(--muted)', maxWidth: 380, margin: '0 auto 26px' }}>Recibimos tu mensaje. El equipo de Norte Circular te contactará por email muy pronto.</p>
          <button onClick={reset} style={{ fontFamily: 'var(--body)', fontWeight: 700, fontSize: 15, color: '#0D47A1', background: '#EBF1FB', border: 'none', padding: '13px 26px', borderRadius: 999, cursor: 'pointer' }}>Enviar otro mensaje</button>
        </div>
      </div>
    );
  }

  return (
    <div data-reveal="left" style={{ background: '#fff', border: '1px solid #ECEFF3', borderRadius: 24, padding: 40, boxShadow: '0 18px 44px rgba(10,39,80,.06)' }}>
      <h2 style={{ fontFamily: 'var(--disp)', fontWeight: 700, fontSize: 26, color: '#0A2750', margin: '0 0 6px' }}>Escribinos</h2>
      <p style={{ fontSize: 15, color: '#6B7A85', margin: '0 0 26px' }}>Completá el formulario y nos ponemos en contacto.</p>

      <label style={labelStyle}>Soy</label>
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 22 }}>
        {TIPOS.map((t) => <button key={t} onClick={() => setTipo(t)} style={tipoBtn(t)}>{t}</button>)}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18, marginBottom: 18 }}>
        <Field label="Nombre *" error={errors.nombre}>
          <input className="nc-input" value={form.nombre} onChange={set('nombre')} placeholder="Tu nombre" />
        </Field>
        <Field label="Email *" error={errors.email}>
          <input className="nc-input" value={form.email} onChange={set('email')} placeholder="nombre@correo.com" />
        </Field>
      </div>
      <div style={{ marginBottom: 18 }}>
        <label style={labelStyle}>Organización / localidad</label>
        <input className="nc-input" value={form.org} onChange={set('org')} placeholder="Municipio, empresa o barrio" />
      </div>
      <Field label="Mensaje *" error={errors.mensaje} mb={24}>
        <textarea className="nc-input" value={form.mensaje} onChange={set('mensaje')} placeholder="Contanos en qué podemos ayudarte" rows={4} style={{ resize: 'vertical' }} />
      </Field>
      <button onClick={submit} className="nc-btn nc-btn-lime" style={{ fontSize: 16 }}>Enviar mensaje</button>
    </div>
  );
}

const labelStyle: React.CSSProperties = { fontFamily: 'var(--body)', fontWeight: 600, fontSize: 13.5, color: '#38474F', display: 'block', marginBottom: 7 };

function Field({ label, error, children, mb }: { label: string; error?: string; children: React.ReactNode; mb?: number }) {
  return (
    <div style={{ marginBottom: mb }}>
      <label style={labelStyle}>{label}</label>
      {children}
      <div style={{ color: '#D24343', fontSize: 12, minHeight: 16, marginTop: 5 }}>{error}</div>
    </div>
  );
}
