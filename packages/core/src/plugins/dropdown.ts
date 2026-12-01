/**
 * Plugin: Dropdown Menu
 * Atributos: data-cp-dropdown="#id" en trigger | data-cp-dropdown-menu en menú
 * Navegación: flechas arriba/abajo, Escape cierra, Enter/Space selecciona
 */

import { CP, type CiplinePlugin } from '../engine/runtime.js';
import { createDismissable } from '../engine/dismissable.js';
import { createKeyboardNav } from '../engine/keyboard-nav.js';

function initDropdown(trigger: HTMLElement): void {
  const targetId = trigger.getAttribute('data-cp-dropdown');
  if (!targetId) return;
  const menu = document.querySelector<HTMLElement>(targetId);
  if (!menu || CP.getInstance(trigger)) return;

  let isOpen = false;
  let cleanupDismiss: (() => void) | null = null;
  let cleanupNav: (() => void) | null = null;

  const open = (): void => {
    if (isOpen) return;
    isOpen = true;
    menu.removeAttribute('hidden');
    trigger.setAttribute('aria-expanded', 'true');
    menu.setAttribute('aria-hidden', 'false');
    cleanupDismiss = createDismissable(menu, { onDismiss: close, trigger });
    cleanupNav = createKeyboardNav(menu, {
      itemSelector: '[role="menuitem"]:not([disabled])',
      orientation: 'vertical',
      onSelect: (item) => { item.click(); close(); },
    });
    // foco al primer item
    menu.querySelector<HTMLElement>('[role="menuitem"]')?.focus();
    trigger.dispatchEvent(new CustomEvent('cp:open', { bubbles: true }));
  };

  const close = (): void => {
    if (!isOpen) return;
    isOpen = false;
    menu.setAttribute('hidden', '');
    trigger.setAttribute('aria-expanded', 'false');
    menu.setAttribute('aria-hidden', 'true');
    cleanupDismiss?.(); cleanupDismiss = null;
    cleanupNav?.(); cleanupNav = null;
    trigger.focus();
    trigger.dispatchEvent(new CustomEvent('cp:close', { bubbles: true }));
  };

  trigger.addEventListener('click', () => isOpen ? close() : open());
  trigger.addEventListener('keydown', (e) => {
    if ((e.key === 'ArrowDown' || e.key === 'Enter') && !isOpen) {
      e.preventDefault(); open();
    }
  });

  CP.setInstance(trigger, { open, close });
  CP.setInstance(menu, { open, close });
}

export const dropdownPlugin: CiplinePlugin = {
  name: 'dropdown',
  selector: '[data-cp-dropdown]',
  init(root = document) {
    root.querySelectorAll<HTMLElement>('[data-cp-dropdown]').forEach(initDropdown);
  },
  destroy(el) { el.removeAttribute('aria-expanded'); },
};
