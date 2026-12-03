/**
 * @cipline/core — Runtime
 * CP: motor central, registro de plugins con WeakMap e inicialización automática
 * con MutationObserver para compatibilidad SPA/SSR (Next.js, Astro, React, etc.)
 */
interface CiplinePlugin {
    name: string;
    selector: string;
    init(root?: ParentNode): void;
    destroy(element: HTMLElement): void;
}
declare class CiplineRuntime {
    private plugins;
    private instances;
    private observer;
    private aliases;
    register(plugin: CiplinePlugin): void;
    /**
     * Registra un alias data-hs-* → data-cp-* para compatibilidad con HTML escrito para Preline.
     * Llama antes de autoInit() si añadís aliases en tiempo de ejecución.
     */
    registerAlias(hsAttr: string, cpAttr: string): void;
    /**
     * Copia atributos data-hs-* como data-cp-* en los elementos que solo tienen el attr HS.
     * Se ejecuta automáticamente antes de cada autoInit().
     */
    private applyAliases;
    autoInit(root?: ParentNode): void;
    /**
     * Observa el DOM y re-inicializa plugins en nodos dinámicos añadidos (SPA/SSR).
     * Usa debounce interno para evitar múltiples llamadas en batch de nodos.
     */
    observeMutations(): void;
    getInstance<T>(element: HTMLElement | string): T | null;
    setInstance(element: Element, data: Record<string, unknown>): void;
    open(target: string): void;
    close(target: string): void;
    private _dispatch;
    destroy(): void;
}
declare const CP: CiplineRuntime;

/**
 * FocusTrap — Atrapa el foco dentro de un contenedor (modales, sheets, drawers).
 * Devuelve una función de cleanup para restaurar el foco al elemento trigger.
 */
declare function createFocusTrap(container: HTMLElement): () => void;

/**
 * Dismissable — Cierra un elemento al hacer clic fuera o presionar Escape.
 * Devuelve cleanup. Usado por Modals, Dropdowns, Popovers, Sheets, etc.
 */
interface DismissableOptions {
    onDismiss: () => void;
    /** Si es true, solo Escape cierra (no clic fuera). Por defecto false. */
    escapeOnly?: boolean;
    /** Elemento que disparó la apertura — excluido del listener de clic. */
    trigger?: Element | null;
}
declare function createDismissable(container: HTMLElement, options: DismissableOptions): () => void;

/**
 * KeyboardNavigation — Navegación por flechas en listas, tabs, dropdowns y menús.
 * Compatible con ARIA: actualiza aria-selected / aria-activedescendant automáticamente.
 */
interface KeyboardNavOptions {
    /** Selector de items navegables dentro del contenedor */
    itemSelector: string;
    /** Orientación de las flechas activas */
    orientation?: 'horizontal' | 'vertical' | 'both';
    /** Si true, la navegación cicla de inicio a fin y viceversa */
    loop?: boolean;
    /** Callback al seleccionar un item con Enter/Space */
    onSelect?: (item: HTMLElement, index: number) => void;
    /** Callback al moverse entre items */
    onMove?: (item: HTMLElement, index: number) => void;
}
declare function createKeyboardNav(container: HTMLElement, options: KeyboardNavOptions): () => void;

/**
 * SwipeDismiss — Gesto táctil para cerrar Bottom Sheets con física de amortiguación.
 * Deslizar hacia abajo > 40% de la altura o con velocidad > 500px/s cierra el sheet.
 */
interface SwipeDismissOptions {
    onDismiss: () => void;
    /** Fracción de la altura que activa el cierre (0–1). Default: 0.4 */
    threshold?: number;
    /** Velocidad mínima en px/s para cierre rápido. Default: 500 */
    velocityThreshold?: number;
}
declare function createSwipeDismiss(container: HTMLElement, options: SwipeDismissOptions): () => void;

/**
 * Plugin: Modal Dialog
 * Atributos: data-cp-modal="#id" en trigger | data-cp-modal-container en <dialog>
 * Cierre: botón [data-cp-modal-close], clic en backdrop, Escape
 */

declare const modalPlugin: CiplinePlugin;

/**
 * Plugin: Bottom Sheet
 * Atributos: data-cp-sheet="#id" en trigger | data-cp-sheet-container en contenedor
 * Cierre: [data-cp-sheet-close], Escape, swipe down, clic en backdrop
 */

declare const bottomSheetPlugin: CiplinePlugin;

/**
 * Plugin: Slide-over Drawer (panel lateral derecho/izquierdo)
 * Atributos: data-cp-drawer="#id" en trigger | data-cp-drawer-container en panel
 * Cierre: [data-cp-drawer-close], Escape, clic fuera
 */

declare const drawerPlugin: CiplinePlugin;

/**
 * Plugin: Dropdown Menu
 * Atributos: data-cp-dropdown="#id" en trigger | data-cp-dropdown-menu en menú
 * Navegación: flechas arriba/abajo, Escape cierra, Enter/Space selecciona
 */

declare const dropdownPlugin: CiplinePlugin;

/**
 * Plugin: Tabs
 * Atributos: data-cp-tabs en contenedor | data-cp-tab="#panel-id" en cada tab
 * ARIA: role="tablist" / role="tab" / role="tabpanel" | aria-selected | aria-controls
 * Navegación: flechas izquierda/derecha (horizontal)
 */

declare const tabsPlugin: CiplinePlugin;

/**
 * Plugin: Segmented Control (estilo iOS)
 * Atributos: data-cp-segmented en contenedor | data-cp-segment en cada opción
 * El indicador deslizante (.cp-segment-indicator) se mueve con transform para spring nativo
 * Navegación: flechas izquierda/derecha
 */

declare const segmentedControlPlugin: CiplinePlugin;

/**
 * Plugin: Accordion
 * Atributos: data-cp-accordion en contenedor | data-cp-accordion-trigger en botón
 * El panel objetivo se referencia por aria-controls en el trigger
 * Soporte: multi-open (default) o single-open con [data-cp-accordion-single]
 */

declare const accordionPlugin: CiplinePlugin;

/**
 * Plugin: Tooltip
 * Atributos: data-cp-tooltip="Texto del tooltip" en el elemento trigger
 * Activación: hover + focus | Cierre: mouseleave + blur
 * Accesibilidad: role="tooltip" + aria-describedby en el trigger
 */

declare const tooltipPlugin: CiplinePlugin;

/**
 * Plugin: Popover
 * Atributos: data-cp-popover="#id" en trigger | data-cp-popover-container en panel
 * Cierre: clic fuera, Escape, [data-cp-popover-close]
 */

declare const popoverPlugin: CiplinePlugin;

/**
 * Plugin: Toast Notification
 * API programática: CP.toast({ message, type, duration })
 * Tipos: 'info' | 'success' | 'warning' | 'danger'
 * Auto-cierre pausable al hover | Apilamiento de múltiples toasts
 */

type ToastType = 'info' | 'success' | 'warning' | 'danger';
interface ToastOptions {
    message: string;
    type?: ToastType;
    duration?: number;
    action?: {
        label: string;
        onClick: () => void;
    };
}
declare const toastPlugin: CiplinePlugin;

/**
 * Plugin: Custom Select / Picker
 * Atributos: data-cp-select en el contenedor nativo <select>
 * Genera un select accesible con lista desplegable, búsqueda y navegación por teclado
 */

declare const selectPlugin: CiplinePlugin;

/**
 * Plugin: Command Palette (⌘K / Ctrl+K)
 * Atributos: data-cp-command en el contenedor del modal de búsqueda
 * Búsqueda: filtra items [data-cp-command-item] por texto
 * API: CP.command.open() / CP.command.close()
 */

declare const commandPalettePlugin: CiplinePlugin;

/**
 * API de compatibilidad con Preline UI (HSStaticMethods).
 * Permite migrar HTML escrito para Preline sin modificar atributos data-hs-*.
 */
declare const HSStaticMethods: {
    autoInit: (category?: string) => void;
    getClassProperty: (el: Element, prop: string, pseudoEl?: string) => string;
    on: (name: string, el: Element, listener: EventListenerOrEventListenerObject) => void;
    off: (name: string, el: Element, listener: EventListenerOrEventListenerObject) => void;
};

export { CP, type CiplinePlugin, HSStaticMethods, type ToastOptions, type ToastType, accordionPlugin, bottomSheetPlugin, commandPalettePlugin, createDismissable, createFocusTrap, createKeyboardNav, createSwipeDismiss, drawerPlugin, dropdownPlugin, modalPlugin, popoverPlugin, segmentedControlPlugin, selectPlugin, tabsPlugin, toastPlugin, tooltipPlugin };
