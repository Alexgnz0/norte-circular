'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Replica el runtime del diseño original: revela elementos [data-reveal]
 * al entrar en viewport y anima contadores [data-count]. Se re-ejecuta en
 * cada cambio de ruta (App Router) para captar los nuevos elementos.
 */
export default function ScrollFX() {
  const pathname = usePathname();

  useEffect(() => {
    const reveals = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    reveals.forEach((el) => {
      el.style.transitionDelay = (el.getAttribute('data-reveal-delay') || '0') + 'ms';
      el.style.willChange = 'opacity, transform';
    });

    const animateCount = (el: HTMLElement) => {
      if ((el as any)._counted) return;
      (el as any)._counted = true;
      const target = parseFloat(el.getAttribute('data-count') || '0') || 0;
      const fmt = el.getAttribute('data-fmt');
      const out = el.matches('span') ? el : (el.querySelector('div') || el);
      const dur = 1700;
      const start = performance.now();
      const fmtVal = (v: number) =>
        fmt === 'es' ? Math.round(v).toLocaleString('es-AR') : String(Math.round(v));
      const step = (now: number) => {
        const t = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - t, 3);
        out.textContent = fmtVal(target * eased);
        if (t < 1) requestAnimationFrame(step);
        else out.textContent = fmtVal(target);
      };
      requestAnimationFrame(step);
    };

    const reveal = (el: HTMLElement) => {
      if (el.classList.contains('nc-in')) return;
      el.classList.add('nc-in');
      if (el.hasAttribute('data-count')) animateCount(el);
    };

    const check = () => {
      const vh = window.innerHeight || 800;
      reveals.forEach((el) => {
        if (el.classList.contains('nc-in')) return;
        const r = el.getBoundingClientRect();
        if (r.top < vh * 0.9 && r.bottom > 0) reveal(el);
      });
    };

    document.addEventListener('scroll', check, { passive: true, capture: true });
    window.addEventListener('resize', check);
    requestAnimationFrame(() => {
      check();
      requestAnimationFrame(check);
    });
    const poll = setInterval(() => {
      check();
      if (reveals.every((el) => el.classList.contains('nc-in'))) clearInterval(poll);
    }, 180);
    const fb = setTimeout(() => clearInterval(poll), 30000);

    return () => {
      clearInterval(poll);
      clearTimeout(fb);
      document.removeEventListener('scroll', check, { capture: true } as any);
      window.removeEventListener('resize', check);
    };
  }, [pathname]);

  return null;
}
