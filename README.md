# ⬡ Cipline Design System

Biblioteca UI open-source de 56 componentes basada en **Apple Human Interface Guidelines (HIG)**, construida con Tailwind CSS y Vanilla TypeScript puro. Diseñada para ser adoptada en cualquier proyecto web con soporte nativo de Light/Dark Mode y 5 temas de proyecto.

## Características

- **56 componentes** en 6 categorías (Acciones, Formularios, Navegación, Overlays, Data Display, Feedback)
- **Tokens semánticos** CSS — cero hardcode de colores en componentes
- **5 temas de proyecto** — `default-apple`, `prichelco`, `sir`, `yateino`, `rights`
- **Light/Dark Mode** automático + clase `.dark`
- **WCAG 2.2 AA** — contraste mínimo 4.5:1, touch targets ≥ 44px
- **Sin dependencias de runtime** — Vanilla TS, 4.85 KB gzipped
- **Bloques y plantillas** listos para copiar/pegar

## Instalación

```bash
npm install @cipline/tokens @cipline/tailwind-preset @cipline/core @cipline/ui
# o con pnpm
pnpm add @cipline/tokens @cipline/tailwind-preset @cipline/core @cipline/ui
```

### 1. Importá los tokens CSS en tu entrada global

```css
/* main.css o app.css */
@import '@cipline/tokens';
@import '@cipline/ui';
```

### 2. Configurá el preset de Tailwind (opcional)

```js
// tailwind.config.js
import ciplinePreset from '@cipline/tailwind-preset';

export default {
  presets: [ciplinePreset],
  content: ['./src/**/*.{html,js,ts,jsx,tsx}'],
};
```

### 3. Inicializá el runtime interactivo

```html
<!-- En tu HTML -->
<script type="module">
  import { CP } from '@cipline/core';
  CP.autoInit();
</script>
```

## CLI — Scaffolding rápido

```bash
# Crear un nuevo proyecto con Cipline
npx cipline init

# Agregar componentes individuales
npx cipline add modal
npx cipline add button badge card
```

## Personalización de temas

Cada proyecto sobreescribe únicamente los tokens de acento y radio en un bloque CSS:

```css
/* En tu CSS global, luego de @import '@cipline/tokens' */
:root[data-theme="prichelco"] {
  --cp-tint-primary: #16A34A;
  --cp-tint-primary-hover: #15803D;
  --cp-tint-soft: rgba(22, 163, 74, 0.12);
  --cp-radius-card: 1.25rem;
}
```

Luego en el HTML:
```html
<html lang="es" data-theme="prichelco">
```

## Uso rápido — Componentes

```html
<!-- Botón Primary -->
<button class="cp-btn cp-btn--primary">Guardar</button>

<!-- Badge de estado -->
<span class="cp-badge cp-badge--success">
  <span class="cp-badge__dot"></span>Activo
</span>

<!-- Input con label y validación -->
<div class="cp-input-wrap">
  <label class="cp-input-label" for="email">Email</label>
  <input class="cp-input cp-input--valid" id="email" type="email" />
  <span class="cp-input-hint cp-input-hint--valid">Email verificado ✓</span>
</div>

<!-- Switch iOS -->
<label class="cp-switch">
  <input type="checkbox" role="switch" checked />
  <div class="cp-switch__track"><div class="cp-switch__thumb"></div></div>
  <span class="cp-switch__label">Notificaciones</span>
</label>
```

## Levantar la documentación local

```bash
# Instalar dependencias
pnpm install

# Iniciar el servidor de docs
pnpm dev

# La documentación corre en http://localhost:5173
```

## Estructura del monorepo

```
cipline/
├── packages/
│   ├── tokens/           # @cipline/tokens — CSS variables Light/Dark/Temas
│   ├── tailwind-preset/  # @cipline/tailwind-preset — Preset para Tailwind 4
│   ├── core/             # @cipline/core — Runtime interactivo (4.85 KB)
│   ├── ui/               # @cipline/ui — 56 componentes CSS
│   └── cli/              # CLI npx cipline
├── blocks/               # Bloques marketing + app UI listos para copiar
├── templates/            # 4 plantillas completas (SaaS, Admin, Portfolio, App)
├── figma-system/         # tokens.json W3C + specs para Figma Variables
└── docs/                 # Sitio de documentación interactiva (Vite)
```

## Proyectos que usan Cipline

| Proyecto | Tema | Descripción |
|---------|------|-------------|
| Prichelco | `prichelco` | Sistema de gestión de precios |
| SIR | `sir` | Sistema de información y reportes |
| Yateino | `yateino` | Plataforma de gestión |
| Rights | `rights` | Gestión de derechos digitales |

## Licencia

MIT — Libre para uso comercial y personal.
