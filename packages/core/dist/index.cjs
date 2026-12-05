"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var index_exports = {};
__export(index_exports, {
  CP: () => CP,
  HSStaticMethods: () => HSStaticMethods,
  accordionPlugin: () => accordionPlugin,
  bottomSheetPlugin: () => bottomSheetPlugin,
  commandPalettePlugin: () => commandPalettePlugin,
  createDismissable: () => createDismissable,
  createFocusTrap: () => createFocusTrap,
  createKeyboardNav: () => createKeyboardNav,
  createSwipeDismiss: () => createSwipeDismiss,
  drawerPlugin: () => drawerPlugin,
  dropdownPlugin: () => dropdownPlugin,
  modalPlugin: () => modalPlugin,
  popoverPlugin: () => popoverPlugin,
  segmentedControlPlugin: () => segmentedControlPlugin,
  selectPlugin: () => selectPlugin,
  tabsPlugin: () => tabsPlugin,
  toastPlugin: () => toastPlugin,
  tooltipPlugin: () => tooltipPlugin
});
module.exports = __toCommonJS(index_exports);

// src/engine/runtime.ts
var HS_ALIASES = {
  "data-hs-overlay": "data-cp-modal",
  "data-hs-collapse": "data-cp-accordion",
  "data-hs-dropdown": "data-cp-dropdown",
  "data-hs-tab": "data-cp-tab",
  "data-hs-tooltip": "data-cp-tooltip",
  "data-hs-remove-element": "data-cp-modal-close",
  "data-hs-overlay-close": "data-cp-modal-close",
  "data-hs-accordion": "data-cp-accordion",
  "data-hs-select": "data-cp-select"
};
var CiplineRuntime = class {
  plugins = /* @__PURE__ */ new Map();
  instances = /* @__PURE__ */ new WeakMap();
  observer = null;
  aliases = new Map(Object.entries(HS_ALIASES));
  register(plugin) {
    this.plugins.set(plugin.name, plugin);
  }
  /**
   * Registra un alias data-hs-* → data-cp-* para compatibilidad con HTML escrito para Preline.
   * Llama antes de autoInit() si añadís aliases en tiempo de ejecución.
   */
  registerAlias(hsAttr, cpAttr) {
    this.aliases.set(hsAttr, cpAttr);
  }
  /**
   * Copia atributos data-hs-* como data-cp-* en los elementos que solo tienen el attr HS.
   * Se ejecuta automáticamente antes de cada autoInit().
   */
  applyAliases(root = document) {
    this.aliases.forEach((cpAttr, hsAttr) => {
      const selector = `[${hsAttr}]`;
      root.querySelectorAll(selector).forEach((el) => {
        if (!el.hasAttribute(cpAttr)) {
          el.setAttribute(cpAttr, el.getAttribute(hsAttr) ?? "");
        }
      });
    });
  }
  autoInit(root = document) {
    this.applyAliases(root);
    for (const plugin of this.plugins.values()) {
      plugin.init(root);
    }
  }
  /**
   * Observa el DOM y re-inicializa plugins en nodos dinámicos añadidos (SPA/SSR).
   * Usa debounce interno para evitar múltiples llamadas en batch de nodos.
   */
  observeMutations() {
    if (this.observer || typeof MutationObserver === "undefined") return;
    let raf = 0;
    this.observer = new MutationObserver((mutations) => {
      let hasNewNodes = false;
      for (const m of mutations) {
        if (m.addedNodes.length) {
          hasNewNodes = true;
          break;
        }
      }
      if (!hasNewNodes) return;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => this.autoInit(document));
    });
    this.observer.observe(document.body, { childList: true, subtree: true });
  }
  getInstance(element) {
    const el = typeof element === "string" ? document.querySelector(element) : element;
    return el ? this.instances.get(el) ?? null : null;
  }
  setInstance(element, data) {
    this.instances.set(element, data);
  }
  open(target) {
    this._dispatch(target, "open");
  }
  close(target) {
    this._dispatch(target, "close");
  }
  _dispatch(selector, method) {
    const el = document.querySelector(selector);
    if (!el) return;
    const inst = this.instances.get(el);
    if (inst?.[method]) inst[method]();
  }
  destroy() {
    this.observer?.disconnect();
    this.observer = null;
  }
};
var CP = new CiplineRuntime();

// src/engine/focus-trap.ts
var FOCUSABLE = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  '[tabindex]:not([tabindex="-1"])',
  "details > summary"
].join(",");
function createFocusTrap(container) {
  const previous = document.activeElement;
  const getFocusable = () => Array.from(container.querySelectorAll(FOCUSABLE)).filter((el) => !el.closest("[hidden]") && !el.closest("[inert]"));
  const handler = (e) => {
    if (e.key !== "Tab") return;
    const nodes = getFocusable();
    if (!nodes.length) {
      e.preventDefault();
      return;
    }
    const first = nodes[0];
    const last = nodes[nodes.length - 1];
    if (e.shiftKey) {
      if (document.activeElement === first) {
        e.preventDefault();
        last.focus();
      }
    } else {
      if (document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  };
  container.addEventListener("keydown", handler);
  getFocusable()[0]?.focus();
  return () => {
    container.removeEventListener("keydown", handler);
    previous?.focus();
  };
}

// src/engine/dismissable.ts
function createDismissable(container, options) {
  const { onDismiss, escapeOnly = false, trigger } = options;
  const onKey = (e) => {
    if (e.key === "Escape") {
      e.stopPropagation();
      onDismiss();
    }
  };
  const onClick = (e) => {
    const target = e.target;
    if (container.contains(target) || trigger?.contains(target)) return;
    onDismiss();
  };
  document.addEventListener("keydown", onKey, { capture: true });
  if (!escapeOnly) {
    requestAnimationFrame(
      () => document.addEventListener("mousedown", onClick, { capture: true })
    );
  }
  return () => {
    document.removeEventListener("keydown", onKey, { capture: true });
    document.removeEventListener("mousedown", onClick, { capture: true });
  };
}

// src/engine/keyboard-nav.ts
function createKeyboardNav(container, options) {
  const { itemSelector, orientation = "vertical", loop = true, onSelect, onMove } = options;
  const getItems = () => Array.from(container.querySelectorAll(itemSelector)).filter((el) => !el.hasAttribute("disabled") && !el.closest("[hidden]"));
  const getActive = (items) => {
    const focused = document.activeElement;
    const idx = items.indexOf(focused);
    return idx >= 0 ? idx : items.findIndex((el) => el.getAttribute("aria-selected") === "true");
  };
  const move = (delta) => {
    const items = getItems();
    if (!items.length) return;
    const current = getActive(items);
    let next = current + delta;
    if (loop) {
      next = (next % items.length + items.length) % items.length;
    } else {
      next = Math.max(0, Math.min(items.length - 1, next));
    }
    items[next]?.focus();
    onMove?.(items[next], next);
  };
  const handler = (e) => {
    const items = getItems();
    if (!items.length) return;
    const isV = orientation === "vertical" || orientation === "both";
    const isH = orientation === "horizontal" || orientation === "both";
    switch (e.key) {
      case "ArrowDown":
        if (isV) {
          e.preventDefault();
          move(1);
        }
        break;
      case "ArrowUp":
        if (isV) {
          e.preventDefault();
          move(-1);
        }
        break;
      case "ArrowRight":
        if (isH) {
          e.preventDefault();
          move(1);
        }
        break;
      case "ArrowLeft":
        if (isH) {
          e.preventDefault();
          move(-1);
        }
        break;
      case "Home": {
        e.preventDefault();
        items[0]?.focus();
        onMove?.(items[0], 0);
        break;
      }
      case "End": {
        e.preventDefault();
        const last = items[items.length - 1];
        last.focus();
        onMove?.(last, items.length - 1);
        break;
      }
      case "Enter":
      case " ": {
        const active = getActive(items);
        if (active >= 0 && items[active]) {
          e.preventDefault();
          onSelect?.(items[active], active);
        }
        break;
      }
    }
  };
  container.addEventListener("keydown", handler);
  return () => container.removeEventListener("keydown", handler);
}

// src/engine/swipe-dismiss.ts
function createSwipeDismiss(container, options) {
  const { onDismiss, threshold = 0.4, velocityThreshold = 500 } = options;
  let startY = 0;
  let lastY = 0;
  let lastTime = 0;
  let velocity = 0;
  let dragging = false;
  const onStart = (e) => {
    startY = e.touches[0].clientY;
    lastY = startY;
    lastTime = Date.now();
    velocity = 0;
    dragging = true;
    container.style.transition = "none";
  };
  const onMove = (e) => {
    if (!dragging) return;
    const y = e.touches[0].clientY;
    const delta = y - startY;
    if (delta < 0) return;
    const now = Date.now();
    const dt = now - lastTime;
    if (dt > 0) velocity = (y - lastY) / (dt / 1e3);
    lastY = y;
    lastTime = now;
    container.style.transform = `translateY(${delta}px)`;
  };
  const onEnd = () => {
    if (!dragging) return;
    dragging = false;
    const delta = lastY - startY;
    const height = container.offsetHeight;
    const shouldDismiss = delta > height * threshold || velocity > velocityThreshold;
    container.style.transition = "";
    if (shouldDismiss) {
      container.style.transform = `translateY(${height}px)`;
      container.addEventListener("transitionend", onDismiss, { once: true });
    } else {
      container.style.transform = "";
    }
  };
  container.addEventListener("touchstart", onStart, { passive: true });
  container.addEventListener("touchmove", onMove, { passive: true });
  container.addEventListener("touchend", onEnd);
  container.addEventListener("touchcancel", onEnd);
  return () => {
    container.removeEventListener("touchstart", onStart);
    container.removeEventListener("touchmove", onMove);
    container.removeEventListener("touchend", onEnd);
    container.removeEventListener("touchcancel", onEnd);
    container.style.transform = "";
    container.style.transition = "";
  };
}

// src/plugins/modal.ts
function initModal(trigger) {
  const targetId = trigger.getAttribute("data-cp-modal");
  if (!targetId) return;
  const dialog = document.querySelector(targetId);
  if (!dialog || CP.getInstance(dialog)) return;
  let cleanupTrap = null;
  let cleanupDismiss = null;
  const open = () => {
    dialog.removeAttribute("hidden");
    dialog.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    trigger.setAttribute("aria-expanded", "true");
    cleanupTrap = createFocusTrap(dialog);
    cleanupDismiss = createDismissable(dialog, {
      onDismiss: close,
      trigger
    });
    dialog.dispatchEvent(new CustomEvent("cp:open", { bubbles: true }));
  };
  const close = () => {
    dialog.setAttribute("hidden", "");
    dialog.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    trigger.setAttribute("aria-expanded", "false");
    cleanupTrap?.();
    cleanupTrap = null;
    cleanupDismiss?.();
    cleanupDismiss = null;
    dialog.dispatchEvent(new CustomEvent("cp:close", { bubbles: true }));
  };
  trigger.addEventListener("click", open);
  dialog.querySelectorAll("[data-cp-modal-close]").forEach(
    (btn) => btn.addEventListener("click", close)
  );
  CP.setInstance(dialog, { open, close });
  CP.setInstance(trigger, { open, close });
}
var modalPlugin = {
  name: "modal",
  selector: "[data-cp-modal]",
  init(root = document) {
    root.querySelectorAll("[data-cp-modal]").forEach(initModal);
  },
  destroy(el) {
    el.removeAttribute("aria-expanded");
  }
};

// src/plugins/bottom-sheet.ts
function initSheet(trigger) {
  const targetId = trigger.getAttribute("data-cp-sheet");
  if (!targetId) return;
  const sheet = document.querySelector(targetId);
  if (!sheet || CP.getInstance(sheet)) return;
  const backdrop = sheet.closest("[data-cp-sheet-backdrop]") ?? null;
  let cleanups = [];
  const open = () => {
    sheet.removeAttribute("hidden");
    sheet.setAttribute("aria-hidden", "false");
    backdrop?.removeAttribute("hidden");
    document.body.style.overflow = "hidden";
    trigger.setAttribute("aria-expanded", "true");
    cleanups = [
      createFocusTrap(sheet),
      createDismissable(sheet, { onDismiss: close, trigger }),
      createSwipeDismiss(sheet, { onDismiss: close })
    ];
    sheet.dispatchEvent(new CustomEvent("cp:open", { bubbles: true }));
  };
  const close = () => {
    sheet.setAttribute("hidden", "");
    sheet.setAttribute("aria-hidden", "true");
    backdrop?.setAttribute("hidden", "");
    document.body.style.overflow = "";
    trigger.setAttribute("aria-expanded", "false");
    cleanups.forEach((fn) => fn());
    cleanups = [];
    sheet.dispatchEvent(new CustomEvent("cp:close", { bubbles: true }));
  };
  trigger.addEventListener("click", open);
  sheet.querySelectorAll("[data-cp-sheet-close]").forEach(
    (btn) => btn.addEventListener("click", close)
  );
  CP.setInstance(sheet, { open, close });
  CP.setInstance(trigger, { open, close });
}
var bottomSheetPlugin = {
  name: "bottom-sheet",
  selector: "[data-cp-sheet]",
  init(root = document) {
    root.querySelectorAll("[data-cp-sheet]").forEach(initSheet);
  },
  destroy(el) {
    el.removeAttribute("aria-expanded");
  }
};

// src/plugins/drawer.ts
function initDrawer(trigger) {
  const targetId = trigger.getAttribute("data-cp-drawer");
  if (!targetId) return;
  const drawer = document.querySelector(targetId);
  if (!drawer || CP.getInstance(drawer)) return;
  let cleanupTrap = null;
  let cleanupDismiss = null;
  const open = () => {
    drawer.removeAttribute("hidden");
    drawer.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    trigger.setAttribute("aria-expanded", "true");
    cleanupTrap = createFocusTrap(drawer);
    cleanupDismiss = createDismissable(drawer, { onDismiss: close, trigger });
    drawer.dispatchEvent(new CustomEvent("cp:open", { bubbles: true }));
  };
  const close = () => {
    drawer.setAttribute("hidden", "");
    drawer.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    trigger.setAttribute("aria-expanded", "false");
    cleanupTrap?.();
    cleanupTrap = null;
    cleanupDismiss?.();
    cleanupDismiss = null;
    drawer.dispatchEvent(new CustomEvent("cp:close", { bubbles: true }));
  };
  trigger.addEventListener("click", open);
  drawer.querySelectorAll("[data-cp-drawer-close]").forEach(
    (btn) => btn.addEventListener("click", close)
  );
  CP.setInstance(drawer, { open, close });
  CP.setInstance(trigger, { open, close });
}
var drawerPlugin = {
  name: "drawer",
  selector: "[data-cp-drawer]",
  init(root = document) {
    root.querySelectorAll("[data-cp-drawer]").forEach(initDrawer);
  },
  destroy(el) {
    el.removeAttribute("aria-expanded");
  }
};

// src/plugins/dropdown.ts
function initDropdown(trigger) {
  const targetId = trigger.getAttribute("data-cp-dropdown");
  if (!targetId) return;
  const menu = document.querySelector(targetId);
  if (!menu || CP.getInstance(trigger)) return;
  let isOpen = false;
  let cleanupDismiss = null;
  let cleanupNav = null;
  const open = () => {
    if (isOpen) return;
    isOpen = true;
    menu.removeAttribute("hidden");
    trigger.setAttribute("aria-expanded", "true");
    menu.setAttribute("aria-hidden", "false");
    cleanupDismiss = createDismissable(menu, { onDismiss: close, trigger });
    cleanupNav = createKeyboardNav(menu, {
      itemSelector: '[role="menuitem"]:not([disabled])',
      orientation: "vertical",
      onSelect: (item) => {
        item.click();
        close();
      }
    });
    menu.querySelector('[role="menuitem"]')?.focus();
    trigger.dispatchEvent(new CustomEvent("cp:open", { bubbles: true }));
  };
  const close = () => {
    if (!isOpen) return;
    isOpen = false;
    menu.setAttribute("hidden", "");
    trigger.setAttribute("aria-expanded", "false");
    menu.setAttribute("aria-hidden", "true");
    cleanupDismiss?.();
    cleanupDismiss = null;
    cleanupNav?.();
    cleanupNav = null;
    trigger.focus();
    trigger.dispatchEvent(new CustomEvent("cp:close", { bubbles: true }));
  };
  trigger.addEventListener("click", () => isOpen ? close() : open());
  trigger.addEventListener("keydown", (e) => {
    if ((e.key === "ArrowDown" || e.key === "Enter") && !isOpen) {
      e.preventDefault();
      open();
    }
  });
  CP.setInstance(trigger, { open, close });
  CP.setInstance(menu, { open, close });
}
var dropdownPlugin = {
  name: "dropdown",
  selector: "[data-cp-dropdown]",
  init(root = document) {
    root.querySelectorAll("[data-cp-dropdown]").forEach(initDropdown);
  },
  destroy(el) {
    el.removeAttribute("aria-expanded");
  }
};

// src/plugins/tabs.ts
function initTabs(container) {
  if (CP.getInstance(container)) return;
  const tabs = Array.from(container.querySelectorAll("[data-cp-tab]"));
  if (!tabs.length) return;
  const getPanel = (tab) => {
    const id = tab.getAttribute("data-cp-tab");
    return id ? document.querySelector(id) : null;
  };
  const activate = (tab) => {
    tabs.forEach((t) => {
      const active = t === tab;
      t.setAttribute("aria-selected", String(active));
      t.setAttribute("tabindex", active ? "0" : "-1");
      getPanel(t)?.toggleAttribute("hidden", !active);
    });
    tab.focus();
    container.dispatchEvent(new CustomEvent("cp:tab-change", {
      bubbles: true,
      detail: { tab }
    }));
  };
  tabs.forEach((tab, i) => {
    tab.setAttribute("role", "tab");
    tab.setAttribute("aria-selected", i === 0 ? "true" : "false");
    tab.setAttribute("tabindex", i === 0 ? "0" : "-1");
    const panel = getPanel(tab);
    if (panel) {
      panel.setAttribute("role", "tabpanel");
      panel.toggleAttribute("hidden", i !== 0);
    }
    tab.addEventListener("click", () => activate(tab));
  });
  const cleanupNav = createKeyboardNav(container, {
    itemSelector: "[data-cp-tab]",
    orientation: "horizontal",
    onSelect: (item) => activate(item),
    onMove: (item) => activate(item)
  });
  CP.setInstance(container, {
    activate,
    cleanup: cleanupNav
  });
}
var tabsPlugin = {
  name: "tabs",
  selector: "[data-cp-tabs]",
  init(root = document) {
    root.querySelectorAll("[data-cp-tabs]").forEach(initTabs);
  },
  destroy() {
  }
};

// src/plugins/segmented-control.ts
function initSegmented(container) {
  if (CP.getInstance(container)) return;
  const segments = Array.from(container.querySelectorAll("[data-cp-segment]"));
  if (!segments.length) return;
  const indicator = container.querySelector(".cp-segment-indicator");
  const moveIndicator = (target) => {
    if (!indicator) return;
    const cRect = container.getBoundingClientRect();
    const tRect = target.getBoundingClientRect();
    indicator.style.transform = `translateX(${tRect.left - cRect.left}px)`;
    indicator.style.width = `${tRect.width}px`;
  };
  const select = (segment) => {
    segments.forEach((s) => {
      const active = s === segment;
      s.setAttribute("aria-selected", String(active));
      s.setAttribute("tabindex", active ? "0" : "-1");
      s.classList.toggle("cp-segment--active", active);
    });
    moveIndicator(segment);
    container.dispatchEvent(new CustomEvent("cp:segment-change", {
      bubbles: true,
      detail: { value: segment.dataset["cpSegment"] ?? segment.textContent?.trim() }
    }));
  };
  segments.forEach((seg, i) => {
    seg.setAttribute("role", "radio");
    seg.setAttribute("aria-selected", i === 0 ? "true" : "false");
    seg.setAttribute("tabindex", i === 0 ? "0" : "-1");
    seg.addEventListener("click", () => select(seg));
  });
  const first = segments[0];
  if (first) {
    select(first);
  }
  const cleanup = createKeyboardNav(container, {
    itemSelector: "[data-cp-segment]",
    orientation: "horizontal",
    onSelect: (item) => select(item),
    onMove: (item) => select(item)
  });
  CP.setInstance(container, { select, cleanup });
}
var segmentedControlPlugin = {
  name: "segmented-control",
  selector: "[data-cp-segmented]",
  init(root = document) {
    root.querySelectorAll("[data-cp-segmented]").forEach(initSegmented);
  },
  destroy() {
  }
};

// src/plugins/accordion.ts
function initAccordion(container) {
  if (CP.getInstance(container)) return;
  const isSingle = container.hasAttribute("data-cp-accordion-single");
  const triggers = Array.from(
    container.querySelectorAll("[data-cp-accordion-trigger]")
  );
  triggers.forEach((trigger) => {
    const panelId = trigger.getAttribute("aria-controls");
    const panel = panelId ? document.getElementById(panelId) : null;
    if (!panel) return;
    trigger.setAttribute(
      "aria-expanded",
      trigger.getAttribute("aria-expanded") ?? "false"
    );
    trigger.addEventListener("click", () => {
      const isOpen = trigger.getAttribute("aria-expanded") === "true";
      if (isSingle && !isOpen) {
        triggers.forEach((t) => {
          if (t !== trigger) {
            t.setAttribute("aria-expanded", "false");
            const p = document.getElementById(t.getAttribute("aria-controls") ?? "");
            if (p) p.setAttribute("hidden", "");
          }
        });
      }
      trigger.setAttribute("aria-expanded", String(!isOpen));
      panel.toggleAttribute("hidden", isOpen);
    });
  });
  CP.setInstance(container, { triggers });
}
var accordionPlugin = {
  name: "accordion",
  selector: "[data-cp-accordion]",
  init(root = document) {
    root.querySelectorAll("[data-cp-accordion]").forEach(initAccordion);
  },
  destroy() {
  }
};

// src/plugins/tooltip.ts
var uid = 0;
function initTooltip(trigger) {
  if (CP.getInstance(trigger)) return;
  const text = trigger.getAttribute("data-cp-tooltip");
  if (!text) return;
  const id = `cp-tooltip-${++uid}`;
  const tip = document.createElement("div");
  tip.id = id;
  tip.setAttribute("role", "tooltip");
  tip.className = "cp-tooltip";
  tip.textContent = text;
  tip.setAttribute("hidden", "");
  document.body.appendChild(tip);
  trigger.setAttribute("aria-describedby", id);
  let timeout = 0;
  const show = () => {
    clearTimeout(timeout);
    timeout = window.setTimeout(() => {
      tip.removeAttribute("hidden");
      const tr = trigger.getBoundingClientRect();
      const tp = tip.getBoundingClientRect();
      const top = tr.top + window.scrollY - tp.height - 8;
      const left = tr.left + window.scrollX + tr.width / 2 - tp.width / 2;
      tip.style.top = `${Math.max(8, top)}px`;
      tip.style.left = `${Math.max(8, left)}px`;
    }, 100);
  };
  const hide = () => {
    clearTimeout(timeout);
    tip.setAttribute("hidden", "");
  };
  trigger.addEventListener("mouseenter", show);
  trigger.addEventListener("mouseleave", hide);
  trigger.addEventListener("focus", show);
  trigger.addEventListener("blur", hide);
  CP.setInstance(trigger, { show, hide, tip });
}
var tooltipPlugin = {
  name: "tooltip",
  selector: "[data-cp-tooltip]",
  init(root = document) {
    root.querySelectorAll("[data-cp-tooltip]").forEach(initTooltip);
  },
  destroy(el) {
    const inst = CP.getInstance(el);
    inst?.tip.remove();
  }
};

// src/plugins/popover.ts
function initPopover(trigger) {
  const targetId = trigger.getAttribute("data-cp-popover");
  if (!targetId) return;
  const panel = document.querySelector(targetId);
  if (!panel || CP.getInstance(trigger)) return;
  let isOpen = false;
  let cleanupDismiss = null;
  let cleanupTrap = null;
  const position = () => {
    const tr = trigger.getBoundingClientRect();
    panel.style.top = `${tr.bottom + window.scrollY + 8}px`;
    const left = tr.left + window.scrollX;
    const right = left + (panel.offsetWidth || 240);
    panel.style.left = `${right > window.innerWidth - 16 ? window.innerWidth - (panel.offsetWidth || 240) - 16 : left}px`;
  };
  const open = () => {
    if (isOpen) return;
    isOpen = true;
    panel.removeAttribute("hidden");
    panel.setAttribute("aria-hidden", "false");
    trigger.setAttribute("aria-expanded", "true");
    position();
    cleanupTrap = createFocusTrap(panel);
    cleanupDismiss = createDismissable(panel, { onDismiss: close, trigger });
    trigger.dispatchEvent(new CustomEvent("cp:open", { bubbles: true }));
  };
  const close = () => {
    if (!isOpen) return;
    isOpen = false;
    panel.setAttribute("hidden", "");
    panel.setAttribute("aria-hidden", "true");
    trigger.setAttribute("aria-expanded", "false");
    cleanupTrap?.();
    cleanupTrap = null;
    cleanupDismiss?.();
    cleanupDismiss = null;
    trigger.focus();
    trigger.dispatchEvent(new CustomEvent("cp:close", { bubbles: true }));
  };
  trigger.addEventListener("click", () => isOpen ? close() : open());
  panel.querySelectorAll("[data-cp-popover-close]").forEach(
    (btn) => btn.addEventListener("click", close)
  );
  CP.setInstance(trigger, { open, close });
  CP.setInstance(panel, { open, close });
}
var popoverPlugin = {
  name: "popover",
  selector: "[data-cp-popover]",
  init(root = document) {
    root.querySelectorAll("[data-cp-popover]").forEach(initPopover);
  },
  destroy(el) {
    el.removeAttribute("aria-expanded");
  }
};

// src/plugins/toast.ts
function getOrCreateContainer() {
  const existing = document.getElementById("cp-toast-container");
  if (existing) return existing;
  const container = document.createElement("div");
  container.id = "cp-toast-container";
  container.className = "cp-toast-container";
  container.setAttribute("aria-live", "polite");
  container.setAttribute("aria-atomic", "false");
  document.body.appendChild(container);
  return container;
}
function showToast(options) {
  const { message, type = "info", duration = 4e3, action } = options;
  const container = getOrCreateContainer();
  const toast = document.createElement("div");
  toast.className = `cp-toast cp-toast--${type}`;
  toast.setAttribute("role", "status");
  const msgEl = document.createElement("span");
  msgEl.className = "cp-toast__message";
  msgEl.textContent = message;
  toast.appendChild(msgEl);
  if (action) {
    const btn = document.createElement("button");
    btn.className = "cp-toast__action";
    btn.textContent = action.label;
    btn.addEventListener("click", () => {
      action.onClick();
      dismiss();
    });
    toast.appendChild(btn);
  }
  const closeBtn = document.createElement("button");
  closeBtn.className = "cp-toast__close";
  closeBtn.setAttribute("aria-label", "Cerrar notificaci\xF3n");
  closeBtn.textContent = "\xD7";
  closeBtn.addEventListener("click", dismiss);
  toast.appendChild(closeBtn);
  container.appendChild(toast);
  let timer = 0;
  const startTimer = () => {
    timer = window.setTimeout(dismiss, duration);
  };
  const pauseTimer = () => clearTimeout(timer);
  toast.addEventListener("mouseenter", pauseTimer);
  toast.addEventListener("mouseleave", startTimer);
  function dismiss() {
    clearTimeout(timer);
    toast.classList.add("cp-toast--leaving");
    toast.addEventListener("animationend", () => toast.remove(), { once: true });
    setTimeout(() => toast.isConnected && toast.remove(), 400);
  }
  startTimer();
  return dismiss;
}
var toastPlugin = {
  name: "toast",
  selector: "[data-cp-toast-trigger]",
  init(root = document) {
    root.querySelectorAll("[data-cp-toast-trigger]").forEach((trigger) => {
      if (trigger.dataset["cpToastInitialized"]) return;
      trigger.dataset["cpToastInitialized"] = "1";
      trigger.addEventListener("click", () => {
        showToast({
          message: trigger.getAttribute("data-cp-toast-message") ?? "Notificaci\xF3n",
          type: trigger.getAttribute("data-cp-toast-type") ?? "info"
        });
      });
    });
    CP["toast"] = showToast;
  },
  destroy() {
  }
};

// src/plugins/select.ts
function initSelect(native) {
  if (CP.getInstance(native)) return;
  native.style.display = "none";
  const options = Array.from(native.options);
  const wrapper = document.createElement("div");
  wrapper.className = "cp-select";
  wrapper.setAttribute("role", "combobox");
  wrapper.setAttribute("aria-haspopup", "listbox");
  wrapper.setAttribute("aria-expanded", "false");
  wrapper.setAttribute("tabindex", "0");
  const btn = document.createElement("div");
  btn.className = "cp-select__trigger";
  btn.setAttribute("aria-live", "polite");
  btn.textContent = options.find((o) => o.selected)?.text ?? options[0]?.text ?? "";
  const list = document.createElement("ul");
  list.className = "cp-select__list";
  list.setAttribute("role", "listbox");
  list.setAttribute("hidden", "");
  options.forEach((opt, i) => {
    const li = document.createElement("li");
    li.className = "cp-select__option";
    li.setAttribute("role", "option");
    li.setAttribute("tabindex", "-1");
    li.setAttribute("aria-selected", opt.selected ? "true" : "false");
    li.dataset["value"] = opt.value;
    li.textContent = opt.text;
    if (opt.disabled) {
      li.setAttribute("aria-disabled", "true");
      li.setAttribute("disabled", "");
    }
    li.addEventListener("click", () => selectOption(i));
    list.appendChild(li);
  });
  wrapper.appendChild(btn);
  wrapper.appendChild(list);
  native.parentNode?.insertBefore(wrapper, native);
  let isOpen = false;
  let cleanupDismiss = null;
  let cleanupNav = null;
  const selectOption = (index) => {
    native.selectedIndex = index;
    btn.textContent = options[index]?.text ?? "";
    list.querySelectorAll('[role="option"]').forEach(
      (el, i) => el.setAttribute("aria-selected", i === index ? "true" : "false")
    );
    native.dispatchEvent(new Event("change", { bubbles: true }));
    close();
  };
  const open = () => {
    if (isOpen) return;
    isOpen = true;
    list.removeAttribute("hidden");
    wrapper.setAttribute("aria-expanded", "true");
    cleanupDismiss = createDismissable(wrapper, { onDismiss: close });
    cleanupNav = createKeyboardNav(list, {
      itemSelector: '[role="option"]:not([disabled])',
      orientation: "vertical",
      onSelect: (_, i) => selectOption(i)
    });
    const selected = list.querySelector('[aria-selected="true"]');
    (selected ?? list.querySelector('[role="option"]'))?.focus();
  };
  const close = () => {
    if (!isOpen) return;
    isOpen = false;
    list.setAttribute("hidden", "");
    wrapper.setAttribute("aria-expanded", "false");
    cleanupDismiss?.();
    cleanupDismiss = null;
    cleanupNav?.();
    cleanupNav = null;
    wrapper.focus();
  };
  wrapper.addEventListener("click", () => isOpen ? close() : open());
  wrapper.addEventListener("keydown", (e) => {
    if ((e.key === "Enter" || e.key === " " || e.key === "ArrowDown") && !isOpen) {
      e.preventDefault();
      open();
    }
  });
  CP.setInstance(native, { open, close });
}
var selectPlugin = {
  name: "select",
  selector: "select[data-cp-select]",
  init(root = document) {
    root.querySelectorAll("select[data-cp-select]").forEach(initSelect);
  },
  destroy() {
  }
};

// src/plugins/command-palette.ts
function initCommand(container) {
  if (CP.getInstance(container)) return;
  const input = container.querySelector("[data-cp-command-input]");
  const list = container.querySelector("[data-cp-command-list]");
  const items = () => Array.from(
    container.querySelectorAll("[data-cp-command-item]")
  );
  let cleanupTrap = null;
  let cleanupDismiss = null;
  let cleanupNav = null;
  const open = () => {
    container.removeAttribute("hidden");
    container.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    input?.focus();
    input?.select();
    cleanupTrap = createFocusTrap(container);
    cleanupDismiss = createDismissable(container, { onDismiss: close });
    if (list) {
      cleanupNav = createKeyboardNav(list, {
        itemSelector: "[data-cp-command-item]:not([hidden])",
        orientation: "vertical",
        onSelect: (item) => {
          item.click();
          close();
        }
      });
    }
    container.dispatchEvent(new CustomEvent("cp:open", { bubbles: true }));
  };
  const close = () => {
    container.setAttribute("hidden", "");
    container.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (input) input.value = "";
    items().forEach((item) => item.removeAttribute("hidden"));
    cleanupTrap?.();
    cleanupTrap = null;
    cleanupDismiss?.();
    cleanupDismiss = null;
    cleanupNav?.();
    cleanupNav = null;
    container.dispatchEvent(new CustomEvent("cp:close", { bubbles: true }));
  };
  input?.addEventListener("input", () => {
    const q = input.value.toLowerCase().trim();
    items().forEach((item) => {
      const text = (item.textContent ?? "").toLowerCase();
      item.toggleAttribute("hidden", !!q && !text.includes(q));
    });
  });
  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key === "k") {
      e.preventDefault();
      container.hasAttribute("hidden") ? open() : close();
    }
  });
  document.querySelectorAll("[data-cp-command-trigger]").forEach(
    (btn) => btn.addEventListener("click", open)
  );
  const api = { open, close };
  CP.setInstance(container, api);
  CP["command"] = api;
}
var commandPalettePlugin = {
  name: "command-palette",
  selector: "[data-cp-command]",
  init(root = document) {
    root.querySelectorAll("[data-cp-command]").forEach(initCommand);
  },
  destroy() {
  }
};

// src/index.ts
var allPlugins = [
  modalPlugin,
  bottomSheetPlugin,
  drawerPlugin,
  dropdownPlugin,
  tabsPlugin,
  segmentedControlPlugin,
  accordionPlugin,
  tooltipPlugin,
  popoverPlugin,
  toastPlugin,
  selectPlugin,
  commandPalettePlugin
];
allPlugins.forEach((p) => CP.register(p));
if (typeof document !== "undefined") {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      CP.autoInit();
      CP.observeMutations();
    });
  } else {
    CP.autoInit();
    CP.observeMutations();
  }
}
if (typeof window !== "undefined") {
  window["CP"] = CP;
}
var HSStaticMethods = {
  autoInit: (category) => {
    void category;
    CP.autoInit();
  },
  getClassProperty: (el, prop, pseudoEl) => getComputedStyle(el, pseudoEl ?? null).getPropertyValue(prop).trim(),
  on: (name, el, listener) => el.addEventListener(name, listener),
  off: (name, el, listener) => el.removeEventListener(name, listener)
};
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  CP,
  HSStaticMethods,
  accordionPlugin,
  bottomSheetPlugin,
  commandPalettePlugin,
  createDismissable,
  createFocusTrap,
  createKeyboardNav,
  createSwipeDismiss,
  drawerPlugin,
  dropdownPlugin,
  modalPlugin,
  popoverPlugin,
  segmentedControlPlugin,
  selectPlugin,
  tabsPlugin,
  toastPlugin,
  tooltipPlugin
});
