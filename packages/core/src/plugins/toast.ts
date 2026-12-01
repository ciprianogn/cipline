/**
 * Plugin: Toast Notification
 * API programática: CP.toast({ message, type, duration })
 * Tipos: 'info' | 'success' | 'warning' | 'danger'
 * Auto-cierre pausable al hover | Apilamiento de múltiples toasts
 */

import { CP } from '../engine/runtime.js';
import type { CiplinePlugin } from '../engine/runtime.js';

export type ToastType = 'info' | 'success' | 'warning' | 'danger';

export interface ToastOptions {
  message: string;
  type?: ToastType;
  duration?: number;
  action?: { label: string; onClick: () => void };
}

function getOrCreateContainer(): HTMLElement {
  const existing = document.getElementById('cp-toast-container');
  if (existing) return existing;
  const container = document.createElement('div');
  container.id = 'cp-toast-container';
  container.className = 'cp-toast-container';
  container.setAttribute('aria-live', 'polite');
  container.setAttribute('aria-atomic', 'false');
  document.body.appendChild(container);
  return container;
}

function showToast(options: ToastOptions): () => void {
  const { message, type = 'info', duration = 4000, action } = options;
  const container = getOrCreateContainer();

  const toast = document.createElement('div');
  toast.className = `cp-toast cp-toast--${type}`;
  toast.setAttribute('role', 'status');

  const msgEl = document.createElement('span');
  msgEl.className = 'cp-toast__message';
  msgEl.textContent = message;
  toast.appendChild(msgEl);

  if (action) {
    const btn = document.createElement('button');
    btn.className = 'cp-toast__action';
    btn.textContent = action.label;
    btn.addEventListener('click', () => { action.onClick(); dismiss(); });
    toast.appendChild(btn);
  }

  const closeBtn = document.createElement('button');
  closeBtn.className = 'cp-toast__close';
  closeBtn.setAttribute('aria-label', 'Cerrar notificación');
  closeBtn.textContent = '×';
  closeBtn.addEventListener('click', dismiss);
  toast.appendChild(closeBtn);

  container.appendChild(toast);

  let timer = 0;

  const startTimer = (): void => {
    timer = window.setTimeout(dismiss, duration);
  };

  const pauseTimer = (): void => clearTimeout(timer);

  toast.addEventListener('mouseenter', pauseTimer);
  toast.addEventListener('mouseleave', startTimer);

  function dismiss(): void {
    clearTimeout(timer);
    toast.classList.add('cp-toast--leaving');
    toast.addEventListener('animationend', () => toast.remove(), { once: true });
    // fallback si no hay animación
    setTimeout(() => toast.isConnected && toast.remove(), 400);
  }

  startTimer();
  return dismiss;
}

// Expone CP.toast globalmente después de init
export const toastPlugin: CiplinePlugin = {
  name: 'toast',
  selector: '[data-cp-toast-trigger]',
  init(root = document) {
    root.querySelectorAll<HTMLElement>('[data-cp-toast-trigger]').forEach(trigger => {
      if (trigger.dataset['cpToastInitialized']) return;
      trigger.dataset['cpToastInitialized'] = '1';
      trigger.addEventListener('click', () => {
        showToast({
          message: trigger.getAttribute('data-cp-toast-message') ?? 'Notificación',
          type: (trigger.getAttribute('data-cp-toast-type') as ToastType) ?? 'info',
        });
      });
    });
    // Registrar API programática en el runtime
    (CP as unknown as Record<string, unknown>)['toast'] = showToast;
  },
  destroy() {},
};
