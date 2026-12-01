/**
 * Plugin: Accordion
 * Atributos: data-cp-accordion en contenedor | data-cp-accordion-trigger en botón
 * El panel objetivo se referencia por aria-controls en el trigger
 * Soporte: multi-open (default) o single-open con [data-cp-accordion-single]
 */

import { CP, type CiplinePlugin } from '../engine/runtime.js';

function initAccordion(container: HTMLElement): void {
  if (CP.getInstance(container)) return;

  const isSingle = container.hasAttribute('data-cp-accordion-single');

  const triggers = Array.from(
    container.querySelectorAll<HTMLElement>('[data-cp-accordion-trigger]')
  );

  triggers.forEach(trigger => {
    const panelId = trigger.getAttribute('aria-controls');
    const panel = panelId ? document.getElementById(panelId) : null;
    if (!panel) return;

    trigger.setAttribute('aria-expanded',
      trigger.getAttribute('aria-expanded') ?? 'false'
    );

    trigger.addEventListener('click', () => {
      const isOpen = trigger.getAttribute('aria-expanded') === 'true';

      if (isSingle && !isOpen) {
        // cerrar todos los demás
        triggers.forEach(t => {
          if (t !== trigger) {
            t.setAttribute('aria-expanded', 'false');
            const p = document.getElementById(t.getAttribute('aria-controls') ?? '');
            if (p) p.setAttribute('hidden', '');
          }
        });
      }

      trigger.setAttribute('aria-expanded', String(!isOpen));
      panel.toggleAttribute('hidden', isOpen);
    });
  });

  CP.setInstance(container, { triggers });
}

export const accordionPlugin: CiplinePlugin = {
  name: 'accordion',
  selector: '[data-cp-accordion]',
  init(root = document) {
    root.querySelectorAll<HTMLElement>('[data-cp-accordion]').forEach(initAccordion);
  },
  destroy() {},
};
