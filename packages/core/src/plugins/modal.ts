/**
 * Plugin: Modal Dialog
 * Atributos: data-cp-modal="#id" en trigger | data-cp-modal-container en <dialog>
 * Cierre: botón [data-cp-modal-close], clic en backdrop, Escape
 */

import { CP, type CiplinePlugin } from '../engine/runtime.js';
import { createFocusTrap } from '../engine/focus-trap.js';
import { createDismissable } from '../engine/dismissable.js';

type ModalInstance = { open: () => void; close: () => void };

function initModal(trigger: HTMLElement): void {
  const targetId = trigger.getAttribute('data-cp-modal');
  if (!targetId) return;
  const dialog = document.querySelector<HTMLElement>(targetId);
  if (!dialog || CP.getInstance(dialog)) return;

  let cleanupTrap: (() => void) | null = null;
  let cleanupDismiss: (() => void) | null = null;

  const open = (): void => {
    dialog.removeAttribute('hidden');
    dialog.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    trigger.setAttribute('aria-expanded', 'true');
    cleanupTrap = createFocusTrap(dialog);
    cleanupDismiss = createDismissable(dialog, {
      onDismiss: close,
      trigger,
    });
    dialog.dispatchEvent(new CustomEvent('cp:open', { bubbles: true }));
  };

  const close = (): void => {
    dialog.setAttribute('hidden', '');
    dialog.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    trigger.setAttribute('aria-expanded', 'false');
    cleanupTrap?.(); cleanupTrap = null;
    cleanupDismiss?.(); cleanupDismiss = null;
    dialog.dispatchEvent(new CustomEvent('cp:close', { bubbles: true }));
  };

  trigger.addEventListener('click', open);
  dialog.querySelectorAll('[data-cp-modal-close]').forEach(btn =>
    btn.addEventListener('click', close)
  );

  CP.setInstance(dialog, { open, close } satisfies ModalInstance);
  CP.setInstance(trigger, { open, close });
}

export const modalPlugin: CiplinePlugin = {
  name: 'modal',
  selector: '[data-cp-modal]',
  init(root = document) {
    root.querySelectorAll<HTMLElement>('[data-cp-modal]').forEach(initModal);
  },
  destroy(el) {
    el.removeAttribute('aria-expanded');
  },
};
