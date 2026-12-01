/**
 * Plugin: Segmented Control (estilo iOS)
 * Atributos: data-cp-segmented en contenedor | data-cp-segment en cada opción
 * El indicador deslizante (.cp-segment-indicator) se mueve con transform para spring nativo
 * Navegación: flechas izquierda/derecha
 */

import { CP, type CiplinePlugin } from '../engine/runtime.js';
import { createKeyboardNav } from '../engine/keyboard-nav.js';

function initSegmented(container: HTMLElement): void {
  if (CP.getInstance(container)) return;

  const segments = Array.from(container.querySelectorAll<HTMLElement>('[data-cp-segment]'));
  if (!segments.length) return;

  const indicator = container.querySelector<HTMLElement>('.cp-segment-indicator');

  const moveIndicator = (target: HTMLElement): void => {
    if (!indicator) return;
    const cRect = container.getBoundingClientRect();
    const tRect = target.getBoundingClientRect();
    indicator.style.transform = `translateX(${tRect.left - cRect.left}px)`;
    indicator.style.width = `${tRect.width}px`;
  };

  const select = (segment: HTMLElement): void => {
    segments.forEach(s => {
      const active = s === segment;
      s.setAttribute('aria-selected', String(active));
      s.setAttribute('tabindex', active ? '0' : '-1');
      s.classList.toggle('cp-segment--active', active);
    });
    moveIndicator(segment);
    container.dispatchEvent(new CustomEvent('cp:segment-change', {
      bubbles: true,
      detail: { value: segment.dataset['cpSegment'] ?? segment.textContent?.trim() },
    }));
  };

  segments.forEach((seg, i) => {
    seg.setAttribute('role', 'radio');
    seg.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
    seg.setAttribute('tabindex', i === 0 ? '0' : '-1');
    seg.addEventListener('click', () => select(seg));
  });

  const first = segments[0];
  if (first) { select(first); }

  const cleanup = createKeyboardNav(container, {
    itemSelector: '[data-cp-segment]',
    orientation: 'horizontal',
    onSelect: (item) => select(item),
    onMove: (item) => select(item),
  });

  CP.setInstance(container, { select, cleanup });
}

export const segmentedControlPlugin: CiplinePlugin = {
  name: 'segmented-control',
  selector: '[data-cp-segmented]',
  init(root = document) {
    root.querySelectorAll<HTMLElement>('[data-cp-segmented]').forEach(initSegmented);
  },
  destroy() {},
};
