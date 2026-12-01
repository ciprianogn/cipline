/**
 * Plugin: Popover
 * Atributos: data-cp-popover="#id" en trigger | data-cp-popover-container en panel
 * Cierre: clic fuera, Escape, [data-cp-popover-close]
 */

import { CP, type CiplinePlugin } from '../engine/runtime.js';
import { createDismissable } from '../engine/dismissable.js';
import { createFocusTrap } from '../engine/focus-trap.js';

function initPopover(trigger: HTMLElement): void {
  const targetId = trigger.getAttribute('data-cp-popover');
  if (!targetId) return;
  const panel = document.querySelector<HTMLElement>(targetId);
  if (!panel || CP.getInstance(trigger)) return;

  let isOpen = false;
  let cleanupDismiss: (() => void) | null = null;
  let cleanupTrap: (() => void) | null = null;

  const position = (): void => {
    const tr = trigger.getBoundingClientRect();
    panel.style.top = `${tr.bottom + window.scrollY + 8}px`;
    const left = tr.left + window.scrollX;
    // ajuste para que no se salga del viewport
    const right = left + (panel.offsetWidth || 240);
    panel.style.left = `${right > window.innerWidth - 16 ? window.innerWidth - (panel.offsetWidth || 240) - 16 : left}px`;
  };

  const open = (): void => {
    if (isOpen) return;
    isOpen = true;
    panel.removeAttribute('hidden');
    panel.setAttribute('aria-hidden', 'false');
    trigger.setAttribute('aria-expanded', 'true');
    position();
    cleanupTrap = createFocusTrap(panel);
    cleanupDismiss = createDismissable(panel, { onDismiss: close, trigger });
    trigger.dispatchEvent(new CustomEvent('cp:open', { bubbles: true }));
  };

  const close = (): void => {
    if (!isOpen) return;
    isOpen = false;
    panel.setAttribute('hidden', '');
    panel.setAttribute('aria-hidden', 'true');
    trigger.setAttribute('aria-expanded', 'false');
    cleanupTrap?.(); cleanupTrap = null;
    cleanupDismiss?.(); cleanupDismiss = null;
    trigger.focus();
    trigger.dispatchEvent(new CustomEvent('cp:close', { bubbles: true }));
  };

  trigger.addEventListener('click', () => isOpen ? close() : open());
  panel.querySelectorAll('[data-cp-popover-close]').forEach(btn =>
    btn.addEventListener('click', close)
  );

  CP.setInstance(trigger, { open, close });
  CP.setInstance(panel, { open, close });
}

export const popoverPlugin: CiplinePlugin = {
  name: 'popover',
  selector: '[data-cp-popover]',
  init(root = document) {
    root.querySelectorAll<HTMLElement>('[data-cp-popover]').forEach(initPopover);
  },
  destroy(el) { el.removeAttribute('aria-expanded'); },
};
