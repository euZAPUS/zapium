/**
 * Tecla «G»: enseña la rejilla de 12 columnas a la que se alinea toda la web (4 en móvil). Easter egg / herramienta de diseño.
 * No actúa mientras se escribe en un campo ni con modificadores.
 */
export {};

addEventListener('keydown', (e) => {
  if (e.key.toLowerCase() !== 'g' || e.ctrlKey || e.metaKey || e.altKey) return;
  const t = e.target as HTMLElement | null;
  if (t?.closest('input, textarea, select, [contenteditable], iframe')) return;
  document.documentElement.classList.toggle('show-grid');
});
