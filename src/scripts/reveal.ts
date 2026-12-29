/**
 * Aparición escalonada (concepto «staggered reveal»):
 *  - `[data-reveal-words]`: el título entra palabra a palabra (cada palabra, un poco después que la anterior);
 *  - `[data-reveal-items]`: los hijos directos (tarjetas) entran uno detrás de otro.
 * Solo se esconde algo si este script corre (clase `can-reveal`): sin JS o con reduced-motion todo se ve desde el principio.
 */
export {};

const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

function splitWords(el: HTMLElement) {
  let i = 0;
  const walk = (node: Node) => {
    for (const child of [...node.childNodes]) {
      if (child.nodeType === Node.TEXT_NODE) {
        const parts = (child.textContent ?? '').split(/(\s+)/);
        const frag = document.createDocumentFragment();
        for (const part of parts) {
          if (!part) continue;
          if (/^\s+$/.test(part)) {
            frag.append(part);
            continue;
          }
          const w = document.createElement('span');
          w.className = 'w';
          w.style.setProperty('--i', String(i++));
          w.textContent = part;
          frag.append(w);
        }
        child.replaceWith(frag);
      } else if (child.nodeType === Node.ELEMENT_NODE) walk(child);
    }
  };
  walk(el);
}

if (!calm && 'IntersectionObserver' in window) {
  const words = document.querySelectorAll<HTMLElement>('[data-reveal-words]');
  const groups = document.querySelectorAll<HTMLElement>('[data-reveal-items]');
  if (words.length || groups.length) {
    document.documentElement.classList.add('can-reveal');
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        }
      },
      { rootMargin: '0px 0px -10% 0px' },
    );
    words.forEach((el) => {
      splitWords(el);
      io.observe(el);
    });
    groups.forEach((el) => {
      [...el.children].forEach((c, i) => (c as HTMLElement).style.setProperty('--i', String(i)));
      io.observe(el);
    });
  }
}
