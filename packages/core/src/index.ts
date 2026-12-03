export { CP } from './engine/runtime.js';
export type { CiplinePlugin } from './engine/runtime.js';
export { createFocusTrap } from './engine/focus-trap.js';
export { createDismissable } from './engine/dismissable.js';
export { createKeyboardNav } from './engine/keyboard-nav.js';
export { createSwipeDismiss } from './engine/swipe-dismiss.js';

export { modalPlugin } from './plugins/modal.js';
export { bottomSheetPlugin } from './plugins/bottom-sheet.js';
export { drawerPlugin } from './plugins/drawer.js';
export { dropdownPlugin } from './plugins/dropdown.js';
export { tabsPlugin } from './plugins/tabs.js';
export { segmentedControlPlugin } from './plugins/segmented-control.js';
export { accordionPlugin } from './plugins/accordion.js';
export { tooltipPlugin } from './plugins/tooltip.js';
export { popoverPlugin } from './plugins/popover.js';
export { toastPlugin } from './plugins/toast.js';
export { selectPlugin } from './plugins/select.js';
export { commandPalettePlugin } from './plugins/command-palette.js';
export type { ToastOptions, ToastType } from './plugins/toast.js';

import { CP } from './engine/runtime.js';
import { modalPlugin } from './plugins/modal.js';
import { bottomSheetPlugin } from './plugins/bottom-sheet.js';
import { drawerPlugin } from './plugins/drawer.js';
import { dropdownPlugin } from './plugins/dropdown.js';
import { tabsPlugin } from './plugins/tabs.js';
import { segmentedControlPlugin } from './plugins/segmented-control.js';
import { accordionPlugin } from './plugins/accordion.js';
import { tooltipPlugin } from './plugins/tooltip.js';
import { popoverPlugin } from './plugins/popover.js';
import { toastPlugin } from './plugins/toast.js';
import { selectPlugin } from './plugins/select.js';
import { commandPalettePlugin } from './plugins/command-palette.js';

const allPlugins = [
  modalPlugin, bottomSheetPlugin, drawerPlugin, dropdownPlugin,
  tabsPlugin, segmentedControlPlugin, accordionPlugin, tooltipPlugin,
  popoverPlugin, toastPlugin, selectPlugin, commandPalettePlugin,
];

allPlugins.forEach(p => CP.register(p));

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => { CP.autoInit(); CP.observeMutations(); });
  } else {
    CP.autoInit();
    CP.observeMutations();
  }
}

// Exponer en window para uso sin módulos
if (typeof window !== 'undefined') {
  (window as unknown as Record<string, unknown>)['CP'] = CP;
}

/**
 * API de compatibilidad con Preline UI (HSStaticMethods).
 * Permite migrar HTML escrito para Preline sin modificar atributos data-hs-*.
 */
export const HSStaticMethods = {
  autoInit: (category?: string) => {
    void category; // se ignora — CP inicializa todos los plugins
    CP.autoInit();
  },
  getClassProperty: (el: Element, prop: string, pseudoEl?: string): string =>
    getComputedStyle(el, pseudoEl ?? null).getPropertyValue(prop).trim(),
  on: (name: string, el: Element, listener: EventListenerOrEventListenerObject) =>
    el.addEventListener(name, listener),
  off: (name: string, el: Element, listener: EventListenerOrEventListenerObject) =>
    el.removeEventListener(name, listener),
};
