/**
 * Plugin: Tooltip
 * Atributos: data-cp-tooltip="Texto del tooltip" en el elemento trigger
 * Activación: hover + focus | Cierre: mouseleave + blur
 * Accesibilidad: role="tooltip" + aria-describedby en el trigger
 */

import { CP, type CiplinePlugin } from '../engine/runtime.js';

let uid = 0;

function initTooltip(trigger: HTMLElement): void {
  if (CP.getInstance(trigger)) return;
  const text = trigger.getAttribute('data-cp-tooltip');
  if (!text) return;

  const id = `cp-tooltip-${++uid}`;
  const tip = document.createElement('div');
  tip.id = id;
  tip.setAttribute('role', 'tooltip');
  tip.className = 'cp-tooltip';
  tip.textContent = text;
  tip.setAttribute('hidden', '');
  document.body.appendChild(tip);
  trigger.setAttribute('aria-describedby', id);

  let timeout = 0;

  const show = (): void => {
    clearTimeout(timeout);
    timeout = window.setTimeout(() => {
      tip.removeAttribute('hidden');
      // Posicionamiento dinámico
      const tr = trigger.getBoundingClientRect();
      const tp = tip.getBoundingClientRect();
      const top = tr.top + window.scrollY - tp.height - 8;
      const left = tr.left + window.scrollX + tr.width / 2 - tp.width / 2;
      tip.style.top = `${Math.max(8, top)}px`;
      tip.style.left = `${Math.max(8, left)}px`;
    }, 100);
  };

  const hide = (): void => {
    clearTimeout(timeout);
    tip.setAttribute('hidden', '');
  };

  trigger.addEventListener('mouseenter', show);
  trigger.addEventListener('mouseleave', hide);
  trigger.addEventListener('focus', show);
  trigger.addEventListener('blur', hide);

  CP.setInstance(trigger, { show, hide, tip });
}

export const tooltipPlugin: CiplinePlugin = {
  name: 'tooltip',
  selector: '[data-cp-tooltip]',
  init(root = document) {
    root.querySelectorAll<HTMLElement>('[data-cp-tooltip]').forEach(initTooltip);
  },
  destroy(el) {
    const inst = CP.getInstance<{ tip: HTMLElement }>(el);
    inst?.tip.remove();
  },
};
