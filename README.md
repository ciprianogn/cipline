# ⬡ Cipline Design System

Biblioteca UI open-source de **55 componentes** basada en **Apple Human Interface Guidelines (HIG)**, construida con Tailwind CSS y Vanilla TypeScript puro. Incluye 55 bloques HTML, 4 plantillas completas y un CLI tipo Shadcn para integrar en segundos.

## Características

- **55 componentes** en 6 categorías (Acciones, Formularios, Navegación, Overlays, Data Display, Feedback)
- **55 bloques HTML** listos para copiar — 28 marketing + 27 app
- **4 plantillas completas** — Admin, SaaS, Portfolio, App Showcase
- **Tokens semánticos** CSS — cero hardcode de colores
- **5 temas de proyecto** — `default-apple`, `prichelco`, `sir`, `yateino`, `rights`
- **Light/Dark Mode** automático + clase `.dark`
- **WCAG 2.2 AA** — contraste ≥ 4.5:1, touch targets ≥ 44px
- **CLI tipo Shadcn** — `npx cipline add hero-centered`

---

## Integración rápida en un proyecto existente

### Paso 1 — Instalá los paquetes

**Con npm:**
```bash
npm install github:ciprianogn/cipline
```

**O desde npm (cuando esté publicado):**
```bash
pnpm add @cipline/tokens @cipline/ui @cipline/core @cipline/tailwind-preset
```

**O vía CDN standalone (sin bundler):**
```html
<link rel="stylesheet" href="https://cdn.cipline.dev/cipline.min.css">
<script src="https://cdn.cipline.dev/cipline.min.js" defer></script>
```

### Paso 2 — Configurá con el CLI

```bash
# Setup automático (detecta framework + gestor de paquetes)
npx cipline init --theme prichelco

# Esto genera cipline.css + .claude/cipline-guide.md en tu proyecto
```

**O manualmente** — creá `cipline.css`:

```css
@import '@cipline/tokens';
@import '@cipline/ui';

/* Tema de tu proyecto (elegí uno) */
@import '@cipline/tokens/themes/prichelco.css';
```

E importalo en tu entrada principal:
```js
// main.js / main.ts / astro entry
import './cipline.css';
```

### Paso 3 — Activá el tema en el HTML

```html
<!-- Elegí tu tema: default-apple | prichelco | sir | yateino | rights -->
<html lang="es" data-theme="prichelco">
```

---

## Uso del CLI

```bash
# Ver todo el catálogo (55 bloques + 4 plantillas)
npx cipline list

# Copiar un bloque al proyecto actual
npx cipline add hero-centered
npx cipline add dashboard-overview --out ./src/components/

# Setup completo con tema y guía para Claude Code
npx cipline init --theme rights
```

---

## Pedir pantallas a Claude Code con Cipline

Después de correr `cipline init`, tu proyecto tendrá `.claude/cipline-guide.md` que enseña a Claude Code a construir con Cipline. Abrí el proyecto y pedí directamente:

```
Creá una pantalla de lista de clientes con tabla CRUD, búsqueda y paginación usando Cipline.
```

Claude Code leerá automáticamente la guía y usará clases `.cp-*` y tokens `var(--cp-*)` en lugar de CSS genérico.

---

## Componentes rápidos

```html
<!-- Botón Primary -->
<button class="cp-btn cp-btn--primary">Guardar</button>

<!-- Badge de estado -->
<span class="cp-badge cp-badge--success">Activo</span>

<!-- Input con label -->
<div class="cp-input-wrap">
  <label class="cp-input-label" for="email">Email</label>
  <input class="cp-input" id="email" type="email" placeholder="tu@email.com" />
</div>

<!-- Switch iOS -->
<label class="cp-switch">
  <input type="checkbox" role="switch" checked />
  <div class="cp-switch__track"><div class="cp-switch__thumb"></div></div>
  <span class="cp-switch__label">Notificaciones</span>
</label>

<!-- Card elevada -->
<div class="cp-card cp-card--elevated">
  <div class="cp-card__header"><h3>Título</h3></div>
  <div class="cp-card__body"><p>Contenido</p></div>
  <div class="cp-card__footer">
    <button class="cp-btn cp-btn--primary cp-btn--sm">Acción</button>
  </div>
</div>

<!-- Modal con trigger -->
<button class="cp-btn cp-btn--primary" data-cp-modal="#mi-modal">Abrir modal</button>
<div id="mi-modal" data-cp-modal-container hidden aria-modal="true" role="dialog">
  <div class="cp-modal-backdrop">
    <div class="cp-modal">
      <div class="cp-modal__header">
        <h2 class="cp-modal__title">Confirmación</h2>
        <button class="cp-icon-btn" data-cp-modal-close aria-label="Cerrar">✕</button>
      </div>
      <div class="cp-modal__body"><p>¿Estás seguro?</p></div>
      <div class="cp-modal__footer">
        <button class="cp-btn cp-btn--ghost" data-cp-modal-close>Cancelar</button>
        <button class="cp-btn cp-btn--primary">Confirmar</button>
      </div>
    </div>
  </div>
</div>
```

---

## Personalización de temas

```css
/* Sobreescribí solo los tokens que necesitás */
:root[data-theme="mi-empresa"] {
  --cp-tint-primary:        #E11D48;   /* Rosa/Rojo */
  --cp-tint-primary-hover:  #BE123C;
  --cp-tint-soft:           rgba(225, 29, 72, 0.12);
  --cp-tint-text:           #9F1239;
  --cp-radius-card:         0.75rem;   /* Esquinas más cuadradas */
  --cp-radius-btn:          0.5rem;
}
```

Luego: `<html data-theme="mi-empresa">`

---

## Configuración de Tailwind (opcional)

```js
// tailwind.config.js
import ciplinePreset from '@cipline/tailwind-preset';

export default {
  presets: [ciplinePreset],
  content: ['./src/**/*.{html,js,ts,astro,jsx,tsx}'],
};
```

Clases de utilidad disponibles: `cp-touch` (44×44px), `cp-interactive` (hover+active+focus-ring), `cp-glass` (glassmorphism).

---

## Documentación

Levantá el sitio de documentación localmente:

```bash
pnpm install
pnpm build          # Compila paquetes
pnpm dev            # Inicia docs en http://localhost:5173
```

---

## Estructura del monorepo

```
cipline/
├── packages/
│   ├── tokens/           # @cipline/tokens — CSS variables Light/Dark/Temas
│   ├── tailwind-preset/  # @cipline/tailwind-preset — Preset v3 y v4
│   ├── core/             # @cipline/core — Runtime interactivo (<8KB gzip)
│   ├── ui/               # @cipline/ui — 55 componentes CSS
│   └── cli/              # CLI: npx cipline
├── blocks/               # 55 bloques HTML (28 marketing + 27 app)
├── templates/            # 4 plantillas completas
├── figma-system/         # tokens.json W3C
└── docs/                 # Sitio Astro multipágina (55 páginas de componentes)
```

---

## Proyectos que usan Cipline

| Proyecto | Tema | Color |
|---------|------|-------|
| Prichelco | `prichelco` | Verde `#16A34A` |
| SIR | `sir` | Índigo `#5856D6` |
| Yateino | `yateino` | Naranja `#FF9500` |
| Rights | `rights` | Púrpura `#AF52DE` |

---

## Licencia

MIT — Libre para uso comercial y personal.
