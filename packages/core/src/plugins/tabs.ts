/**
 * Plugin: Tabs
 * Atributos: data-cp-tabs en contenedor | data-cp-tab="#panel-id" en cada tab
 * ARIA: role="tablist" / role="tab" / role="tabpanel" | aria-selected | aria-controls
 * Navegación: flechas izquierda/derecha (horizontal)
 */

import { CP, type CiplinePlugin } from '../engine/runtime.js';
import { createKeyboardNav } from '../engine/keyboard-nav.js';

function initTabs(container: HTMLElement): void {
  if (CP.getInstance(container)) return;

  const tabs = Array.from(container.querySelectorAll<HTMLElement>('[data-cp-tab]'));
  if (!tabs.length) return;

  const getPanel = (tab: HTMLElement): HTMLElement | null => {
    const id = tab.getAttribute('data-cp-tab');
    return id ? document.querySelector<HTMLElement>(id) : null;
  };

  const activate = (tab: HTMLElement): void => {
    tabs.forEach(t => {
      const active = t === tab;
      t.setAttribute('aria-selected', String(active));
      t.setAttribute('tabindex', active ? '0' : '-1');
      getPanel(t)?.toggleAttribute('hidden', !active);
    });
    tab.focus();
    container.dispatchEvent(new CustomEvent('cp:tab-change', {
      bubbles: true, detail: { tab },
    }));
  };

  // ARIA setup
  tabs.forEach((tab, i) => {
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
    tab.setAttribute('tabindex', i === 0 ? '0' : '-1');
    const panel = getPanel(tab);
    if (panel) {
      panel.setAttribute('role', 'tabpanel');
      panel.toggleAttribute('hidden', i !== 0);
    }
    tab.addEventListener('click', () => activate(tab));
  });

  const cleanupNav = createKeyboardNav(container, {
    itemSelector: '[data-cp-tab]',
    orientation: 'horizontal',
    onSelect: (item) => activate(item),
    onMove: (item) => activate(item),
  });

  CP.setInstance(container, {
    activate,
    cleanup: cleanupNav,
  });
}

export const tabsPlugin: CiplinePlugin = {
  name: 'tabs',
  selector: '[data-cp-tabs]',
  init(root = document) {
    root.querySelectorAll<HTMLElement>('[data-cp-tabs]').forEach(initTabs);
  },
  destroy() {},
};
