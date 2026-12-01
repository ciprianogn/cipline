/**
 * FocusTrap — Atrapa el foco dentro de un contenedor (modales, sheets, drawers).
 * Devuelve una función de cleanup para restaurar el foco al elemento trigger.
 */

const FOCUSABLE = [
  'a[href]', 'button:not([disabled])', 'input:not([disabled])',
  'select:not([disabled])', 'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])', 'details > summary',
].join(',');

export function createFocusTrap(container: HTMLElement): () => void {
  const previous = document.activeElement as HTMLElement | null;

  const getFocusable = (): HTMLElement[] =>
    Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE))
      .filter(el => !el.closest('[hidden]') && !el.closest('[inert]'));

  const handler = (e: KeyboardEvent): void => {
    if (e.key !== 'Tab') return;
    const nodes = getFocusable();
    if (!nodes.length) { e.preventDefault(); return; }
    const first = nodes[0]!;
    const last = nodes[nodes.length - 1]!;
    if (e.shiftKey) {
      if (document.activeElement === first) { e.preventDefault(); last.focus(); }
    } else {
      if (document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  };

  container.addEventListener('keydown', handler);
  // Foco inicial al primer elemento focusable del contenedor
  getFocusable()[0]?.focus();

  return () => {
    container.removeEventListener('keydown', handler);
    previous?.focus();
  };
}
