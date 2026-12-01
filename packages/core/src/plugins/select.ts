/**
 * Plugin: Custom Select / Picker
 * Atributos: data-cp-select en el contenedor nativo <select>
 * Genera un select accesible con lista desplegable, búsqueda y navegación por teclado
 */

import { CP, type CiplinePlugin } from '../engine/runtime.js';
import { createKeyboardNav } from '../engine/keyboard-nav.js';
import { createDismissable } from '../engine/dismissable.js';

function initSelect(native: HTMLSelectElement): void {
  if (CP.getInstance(native)) return;

  native.style.display = 'none';
  const options = Array.from(native.options);

  const wrapper = document.createElement('div');
  wrapper.className = 'cp-select';
  wrapper.setAttribute('role', 'combobox');
  wrapper.setAttribute('aria-haspopup', 'listbox');
  wrapper.setAttribute('aria-expanded', 'false');
  wrapper.setAttribute('tabindex', '0');

  const btn = document.createElement('div');
  btn.className = 'cp-select__trigger';
  btn.setAttribute('aria-live', 'polite');
  btn.textContent = options.find(o => o.selected)?.text ?? options[0]?.text ?? '';

  const list = document.createElement('ul');
  list.className = 'cp-select__list';
  list.setAttribute('role', 'listbox');
  list.setAttribute('hidden', '');

  options.forEach((opt, i) => {
    const li = document.createElement('li');
    li.className = 'cp-select__option';
    li.setAttribute('role', 'option');
    li.setAttribute('tabindex', '-1');
    li.setAttribute('aria-selected', opt.selected ? 'true' : 'false');
    li.dataset['value'] = opt.value;
    li.textContent = opt.text;
    if (opt.disabled) {
      li.setAttribute('aria-disabled', 'true');
      li.setAttribute('disabled', '');
    }
    li.addEventListener('click', () => selectOption(i));
    list.appendChild(li);
  });

  wrapper.appendChild(btn);
  wrapper.appendChild(list);
  native.parentNode?.insertBefore(wrapper, native);

  let isOpen = false;
  let cleanupDismiss: (() => void) | null = null;
  let cleanupNav: (() => void) | null = null;

  const selectOption = (index: number): void => {
    native.selectedIndex = index;
    btn.textContent = options[index]?.text ?? '';
    list.querySelectorAll<HTMLElement>('[role="option"]').forEach((el, i) =>
      el.setAttribute('aria-selected', i === index ? 'true' : 'false')
    );
    native.dispatchEvent(new Event('change', { bubbles: true }));
    close();
  };

  const open = (): void => {
    if (isOpen) return;
    isOpen = true;
    list.removeAttribute('hidden');
    wrapper.setAttribute('aria-expanded', 'true');
    cleanupDismiss = createDismissable(wrapper, { onDismiss: close });
    cleanupNav = createKeyboardNav(list, {
      itemSelector: '[role="option"]:not([disabled])',
      orientation: 'vertical',
      onSelect: (_, i) => selectOption(i),
    });
    const selected = list.querySelector<HTMLElement>('[aria-selected="true"]');
    (selected ?? list.querySelector<HTMLElement>('[role="option"]'))?.focus();
  };

  const close = (): void => {
    if (!isOpen) return;
    isOpen = false;
    list.setAttribute('hidden', '');
    wrapper.setAttribute('aria-expanded', 'false');
    cleanupDismiss?.(); cleanupDismiss = null;
    cleanupNav?.(); cleanupNav = null;
    wrapper.focus();
  };

  wrapper.addEventListener('click', () => isOpen ? close() : open());
  wrapper.addEventListener('keydown', (e) => {
    if ((e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown') && !isOpen) {
      e.preventDefault(); open();
    }
  });

  CP.setInstance(native, { open, close });
}

export const selectPlugin: CiplinePlugin = {
  name: 'select',
  selector: 'select[data-cp-select]',
  init(root = document) {
    root.querySelectorAll<HTMLSelectElement>('select[data-cp-select]').forEach(initSelect);
  },
  destroy() {},
};
