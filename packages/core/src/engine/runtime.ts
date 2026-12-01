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

class CiplineRuntime {
  private plugins = new Map<string, CiplinePlugin>();
  private instances = new WeakMap<Element, Record<string, unknown>>();
  private observer: MutationObserver | null = null;

  register(plugin: CiplinePlugin): void {
    this.plugins.set(plugin.name, plugin);
  }

  autoInit(root: ParentNode = document): void {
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
