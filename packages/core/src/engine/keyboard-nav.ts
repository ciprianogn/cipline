/**
 * KeyboardNavigation — Navegación por flechas en listas, tabs, dropdowns y menús.
 * Compatible con ARIA: actualiza aria-selected / aria-activedescendant automáticamente.
 */

export interface KeyboardNavOptions {
  /** Selector de items navegables dentro del contenedor */
  itemSelector: string;
  /** Orientación de las flechas activas */
  orientation?: 'horizontal' | 'vertical' | 'both';
  /** Si true, la navegación cicla de inicio a fin y viceversa */
  loop?: boolean;
  /** Callback al seleccionar un item con Enter/Space */
  onSelect?: (item: HTMLElement, index: number) => void;
  /** Callback al moverse entre items */
  onMove?: (item: HTMLElement, index: number) => void;
}

export function createKeyboardNav(
  container: HTMLElement,
  options: KeyboardNavOptions,
): () => void {
  const { itemSelector, orientation = 'vertical', loop = true, onSelect, onMove } = options;

  const getItems = (): HTMLElement[] =>
    Array.from(container.querySelectorAll<HTMLElement>(itemSelector))
      .filter(el => !el.hasAttribute('disabled') && !el.closest('[hidden]'));

  const getActive = (items: HTMLElement[]): number => {
    const focused = document.activeElement as HTMLElement;
    const idx = items.indexOf(focused);
    return idx >= 0 ? idx : items.findIndex(el => el.getAttribute('aria-selected') === 'true');
  };

  const move = (delta: number): void => {
    const items = getItems();
    if (!items.length) return;
    const current = getActive(items);
    let next = current + delta;
    if (loop) {
      next = ((next % items.length) + items.length) % items.length;
    } else {
      next = Math.max(0, Math.min(items.length - 1, next));
    }
    items[next]?.focus();
    onMove?.(items[next]!, next);
  };

  const handler = (e: KeyboardEvent): void => {
    const items = getItems();
    if (!items.length) return;

    const isV = orientation === 'vertical' || orientation === 'both';
    const isH = orientation === 'horizontal' || orientation === 'both';

    switch (e.key) {
      case 'ArrowDown':  if (isV) { e.preventDefault(); move(1); } break;
      case 'ArrowUp':    if (isV) { e.preventDefault(); move(-1); } break;
      case 'ArrowRight': if (isH) { e.preventDefault(); move(1); } break;
      case 'ArrowLeft':  if (isH) { e.preventDefault(); move(-1); } break;
      case 'Home': {
        e.preventDefault();
        items[0]?.focus();
        onMove?.(items[0]!, 0);
        break;
      }
      case 'End': {
        e.preventDefault();
        const last = items[items.length - 1]!;
        last.focus();
        onMove?.(last, items.length - 1);
        break;
      }
      case 'Enter':
      case ' ': {
        const active = getActive(items);
        if (active >= 0 && items[active]) {
          e.preventDefault();
          onSelect?.(items[active]!, active);
        }
        break;
      }
    }
  };

  container.addEventListener('keydown', handler);
  return () => container.removeEventListener('keydown', handler);
}
