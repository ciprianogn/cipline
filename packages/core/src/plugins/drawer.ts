/**
 * Plugin: Slide-over Drawer (panel lateral derecho/izquierdo)
 * Atributos: data-cp-drawer="#id" en trigger | data-cp-drawer-container en panel
 * Cierre: [data-cp-drawer-close], Escape, clic fuera
 */

import { CP, type CiplinePlugin } from '../engine/runtime.js';
import { createFocusTrap } from '../engine/focus-trap.js';
import { createDismissable } from '../engine/dismissable.js';

function initDrawer(trigger: HTMLElement): void {
  const targetId = trigger.getAttribute('data-cp-drawer');
  if (!targetId) return;
  const drawer = document.querySelector<HTMLElement>(targetId);
  if (!drawer || CP.getInstance(drawer)) return;

  let cleanupTrap: (() => void) | null = null;
  let cleanupDismiss: (() => void) | null = null;

  const open = (): void => {
    drawer.removeAttribute('hidden');
    drawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    trigger.setAttribute('aria-expanded', 'true');
    cleanupTrap = createFocusTrap(drawer);
    cleanupDismiss = createDismissable(drawer, { onDismiss: close, trigger });
    drawer.dispatchEvent(new CustomEvent('cp:open', { bubbles: true }));
  };

  const close = (): void => {
    drawer.setAttribute('hidden', '');
    drawer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    trigger.setAttribute('aria-expanded', 'false');
    cleanupTrap?.(); cleanupTrap = null;
    cleanupDismiss?.(); cleanupDismiss = null;
    drawer.dispatchEvent(new CustomEvent('cp:close', { bubbles: true }));
  };

  trigger.addEventListener('click', open);
  drawer.querySelectorAll('[data-cp-drawer-close]').forEach(btn =>
    btn.addEventListener('click', close)
  );

  CP.setInstance(drawer, { open, close });
  CP.setInstance(trigger, { open, close });
}

export const drawerPlugin: CiplinePlugin = {
  name: 'drawer',
  selector: '[data-cp-drawer]',
  init(root = document) {
    root.querySelectorAll<HTMLElement>('[data-cp-drawer]').forEach(initDrawer);
  },
  destroy(el) { el.removeAttribute('aria-expanded'); },
};
