/**
 * Dismissable — Cierra un elemento al hacer clic fuera o presionar Escape.
 * Devuelve cleanup. Usado por Modals, Dropdowns, Popovers, Sheets, etc.
 */

export interface DismissableOptions {
  onDismiss: () => void;
  /** Si es true, solo Escape cierra (no clic fuera). Por defecto false. */
  escapeOnly?: boolean;
  /** Elemento que disparó la apertura — excluido del listener de clic. */
  trigger?: Element | null;
}

export function createDismissable(
  container: HTMLElement,
  options: DismissableOptions,
): () => void {
  const { onDismiss, escapeOnly = false, trigger } = options;

  const onKey = (e: KeyboardEvent): void => {
    if (e.key === 'Escape') { e.stopPropagation(); onDismiss(); }
  };

  const onClick = (e: MouseEvent): void => {
    const target = e.target as Node;
    if (container.contains(target) || trigger?.contains(target)) return;
    onDismiss();
  };

  document.addEventListener('keydown', onKey, { capture: true });
  if (!escapeOnly) {
    // rAF para que el clic que abrió el overlay no lo cierre inmediatamente
    requestAnimationFrame(() =>
      document.addEventListener('mousedown', onClick, { capture: true })
    );
  }

  return () => {
    document.removeEventListener('keydown', onKey, { capture: true });
    document.removeEventListener('mousedown', onClick, { capture: true });
  };
}
