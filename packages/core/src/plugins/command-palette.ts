/**
 * Plugin: Command Palette (⌘K / Ctrl+K)
 * Atributos: data-cp-command en el contenedor del modal de búsqueda
 * Búsqueda: filtra items [data-cp-command-item] por texto
 * API: CP.command.open() / CP.command.close()
 */

import { CP, type CiplinePlugin } from '../engine/runtime.js';
import { createFocusTrap } from '../engine/focus-trap.js';
import { createDismissable } from '../engine/dismissable.js';
import { createKeyboardNav } from '../engine/keyboard-nav.js';

function initCommand(container: HTMLElement): void {
  if (CP.getInstance(container)) return;

  const input = container.querySelector<HTMLInputElement>('[data-cp-command-input]');
  const list  = container.querySelector<HTMLElement>('[data-cp-command-list]');
  const items = () => Array.from(
    container.querySelectorAll<HTMLElement>('[data-cp-command-item]')
  );

  let cleanupTrap: (() => void) | null = null;
  let cleanupDismiss: (() => void) | null = null;
  let cleanupNav: (() => void) | null = null;

  const open = (): void => {
    container.removeAttribute('hidden');
    container.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    input?.focus();
    input?.select();
    cleanupTrap = createFocusTrap(container);
    cleanupDismiss = createDismissable(container, { onDismiss: close });
    if (list) {
      cleanupNav = createKeyboardNav(list, {
        itemSelector: '[data-cp-command-item]:not([hidden])',
        orientation: 'vertical',
        onSelect: (item) => { item.click(); close(); },
      });
    }
    container.dispatchEvent(new CustomEvent('cp:open', { bubbles: true }));
  };

  const close = (): void => {
    container.setAttribute('hidden', '');
    container.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (input) input.value = '';
    items().forEach(item => item.removeAttribute('hidden'));
    cleanupTrap?.(); cleanupTrap = null;
    cleanupDismiss?.(); cleanupDismiss = null;
    cleanupNav?.(); cleanupNav = null;
    container.dispatchEvent(new CustomEvent('cp:close', { bubbles: true }));
  };

  // Filtrado en tiempo real
  input?.addEventListener('input', () => {
    const q = input.value.toLowerCase().trim();
    items().forEach(item => {
      const text = (item.textContent ?? '').toLowerCase();
      item.toggleAttribute('hidden', !!q && !text.includes(q));
    });
  });

  // Atajo de teclado global ⌘K / Ctrl+K
  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
      e.preventDefault();
      container.hasAttribute('hidden') ? open() : close();
    }
  });

  // Triggers manuales
  document.querySelectorAll<HTMLElement>('[data-cp-command-trigger]').forEach(btn =>
    btn.addEventListener('click', open)
  );

  const api = { open, close };
  CP.setInstance(container, api);
  // Exponer en runtime como CP.command
  (CP as unknown as Record<string, unknown>)['command'] = api;
}

export const commandPalettePlugin: CiplinePlugin = {
  name: 'command-palette',
  selector: '[data-cp-command]',
  init(root = document) {
    root.querySelectorAll<HTMLElement>('[data-cp-command]').forEach(initCommand);
  },
  destroy() {},
};
