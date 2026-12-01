/**
 * Plugin: Bottom Sheet
 * Atributos: data-cp-sheet="#id" en trigger | data-cp-sheet-container en contenedor
 * Cierre: [data-cp-sheet-close], Escape, swipe down, clic en backdrop
 */

import { CP, type CiplinePlugin } from '../engine/runtime.js';
import { createFocusTrap } from '../engine/focus-trap.js';
import { createDismissable } from '../engine/dismissable.js';
import { createSwipeDismiss } from '../engine/swipe-dismiss.js';

function initSheet(trigger: HTMLElement): void {
  const targetId = trigger.getAttribute('data-cp-sheet');
  if (!targetId) return;
  const sheet = document.querySelector<HTMLElement>(targetId);
  if (!sheet || CP.getInstance(sheet)) return;

  const backdrop = sheet.closest<HTMLElement>('[data-cp-sheet-backdrop]') ?? null;
  let cleanups: Array<() => void> = [];

  const open = (): void => {
    sheet.removeAttribute('hidden');
    sheet.setAttribute('aria-hidden', 'false');
    backdrop?.removeAttribute('hidden');
    document.body.style.overflow = 'hidden';
    trigger.setAttribute('aria-expanded', 'true');
    cleanups = [
      createFocusTrap(sheet),
      createDismissable(sheet, { onDismiss: close, trigger }),
      createSwipeDismiss(sheet, { onDismiss: close }),
    ];
    sheet.dispatchEvent(new CustomEvent('cp:open', { bubbles: true }));
  };

  const close = (): void => {
    sheet.setAttribute('hidden', '');
    sheet.setAttribute('aria-hidden', 'true');
    backdrop?.setAttribute('hidden', '');
    document.body.style.overflow = '';
    trigger.setAttribute('aria-expanded', 'false');
    cleanups.forEach(fn => fn());
    cleanups = [];
    sheet.dispatchEvent(new CustomEvent('cp:close', { bubbles: true }));
  };

  trigger.addEventListener('click', open);
  sheet.querySelectorAll('[data-cp-sheet-close]').forEach(btn =>
    btn.addEventListener('click', close)
  );

  CP.setInstance(sheet, { open, close });
  CP.setInstance(trigger, { open, close });
}

export const bottomSheetPlugin: CiplinePlugin = {
  name: 'bottom-sheet',
  selector: '[data-cp-sheet]',
  init(root = document) {
    root.querySelectorAll<HTMLElement>('[data-cp-sheet]').forEach(initSheet);
  },
  destroy(el) { el.removeAttribute('aria-expanded'); },
};
