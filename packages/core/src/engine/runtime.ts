/**
 * @cipline/core — Runtime
 * CP: motor central, registro de plugins con WeakMap e inicialización automática
 * con MutationObserver para compatibilidad SPA/SSR (Next.js, Astro, React, etc.)
 */

export interface CiplinePlugin {
  name: string;
  selector: string;
  init(root?: ParentNode): void;
  destroy(element: HTMLElement): void;
}

/** Mapa de compatibilidad Preline → Cipline para atributos data-hs-* */
const HS_ALIASES: Record<string, string> = {
  'data-hs-overlay':        'data-cp-modal',
  'data-hs-collapse':       'data-cp-accordion',
  'data-hs-dropdown':       'data-cp-dropdown',
  'data-hs-tab':            'data-cp-tab',
  'data-hs-tooltip':        'data-cp-tooltip',
  'data-hs-remove-element': 'data-cp-modal-close',
  'data-hs-overlay-close':  'data-cp-modal-close',
  'data-hs-accordion':      'data-cp-accordion',
  'data-hs-select':         'data-cp-select',
};

class CiplineRuntime {
  private plugins = new Map<string, CiplinePlugin>();
  private instances = new WeakMap<Element, Record<string, unknown>>();
  private observer: MutationObserver | null = null;
  private aliases = new Map<string, string>(Object.entries(HS_ALIASES));

  register(plugin: CiplinePlugin): void {
    this.plugins.set(plugin.name, plugin);
  }

  /**
   * Registra un alias data-hs-* → data-cp-* para compatibilidad con HTML escrito para Preline.
   * Llama antes de autoInit() si añadís aliases en tiempo de ejecución.
   */
  registerAlias(hsAttr: string, cpAttr: string): void {
    this.aliases.set(hsAttr, cpAttr);
  }

  /**
   * Copia atributos data-hs-* como data-cp-* en los elementos que solo tienen el attr HS.
   * Se ejecuta automáticamente antes de cada autoInit().
   */
  private applyAliases(root: ParentNode = document): void {
    this.aliases.forEach((cpAttr, hsAttr) => {
      const selector = `[${hsAttr}]`;
      (root as Document | Element).querySelectorAll<HTMLElement>(selector).forEach(el => {
        if (!el.hasAttribute(cpAttr)) {
          el.setAttribute(cpAttr, el.getAttribute(hsAttr) ?? '');
        }
      });
    });
  }

  autoInit(root: ParentNode = document): void {
    this.applyAliases(root);
    for (const plugin of this.plugins.values()) {
      plugin.init(root);
    }
  }

  /**
   * Observa el DOM y re-inicializa plugins en nodos dinámicos añadidos (SPA/SSR).
   * Usa debounce interno para evitar múltiples llamadas en batch de nodos.
   */
  observeMutations(): void {
    if (this.observer || typeof MutationObserver === 'undefined') return;
    let raf = 0;
    this.observer = new MutationObserver((mutations) => {
      let hasNewNodes = false;
      for (const m of mutations) {
        if (m.addedNodes.length) { hasNewNodes = true; break; }
      }
      if (!hasNewNodes) return;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => this.autoInit(document));
    });
    this.observer.observe(document.body, { childList: true, subtree: true });
  }

  getInstance<T>(element: HTMLElement | string): T | null {
    const el = typeof element === 'string'
      ? document.querySelector<HTMLElement>(element)
      : element;
    return el ? (this.instances.get(el) as T ?? null) : null;
  }

  setInstance(element: Element, data: Record<string, unknown>): void {
    this.instances.set(element, data);
  }

  open(target: string): void {
    this._dispatch(target, 'open');
  }

  close(target: string): void {
    this._dispatch(target, 'close');
  }

  private _dispatch(selector: string, method: 'open' | 'close'): void {
    const el = document.querySelector<HTMLElement>(selector);
    if (!el) return;
    const inst = this.instances.get(el) as Record<string, () => void> | undefined;
    if (inst?.[method]) inst[method]();
  }

  destroy(): void {
    this.observer?.disconnect();
    this.observer = null;
  }
}

export const CP = new CiplineRuntime();
