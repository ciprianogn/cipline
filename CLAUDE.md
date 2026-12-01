# CLAUDE.md — Reglas de Desarrollo de Cipline

## Identidad del Proyecto

**Cipline** es una biblioteca UI open-source basada en Tailwind CSS y Vanilla TypeScript con paridad funcional frente a Preline UI, diseñada bajo las Human Interface Guidelines (Apple HIG) y principios universales de UX (Claridad, Deferencia y Profundidad).

## Equipo y Cadena de Mando

- **Ernesto (Dirección General):** Orquestación general y seguimiento de hitos.
- **Valentina (Directora de Diseño):** Dirección visual, paridad 1:1 Figma↔código, aprobación estética.
- **Marcos (Líder Técnico):** Arquitectura del monorepo, estándares de código y dependencias.
- **Julián (UX/UI & Frontend Lead):** Dueño técnico de componentes, bloques y plantillas con las 4 skills UX/UI.
- **Florencia (QA & Accesibilidad):** Auditoría WCAG 2.2 AA, pruebas de teclado y responsividad.

## Reglas Innegociables de Diseño y Código (Quality Gates)

1. **Retícula Espacial de 8pt:** Todo padding, margin, gap y dimensión debe ser múltiplo de 4px/8px (`4, 8, 12, 16, 20, 24, 32, 48, 64`). Prohibidos los valores arbitrarios fuera de escala.

2. **Ergonomía Táctil (44px):** Todo elemento interactivo (`button`, `a`, `input`, `select`, tabs, cierres de modal) debe medir mínimo `44x44px` (`min-h-[44px]`) y tener mínimo `8px` (`gap-2`) de separación entre objetivos adyacentes.

3. **Tipografía Segura en iOS:** Todos los `<input>`, `<textarea>` y `<select>` deben tener `font-size >= 16px` (`text-base`) para evitar zoom automático en Safari iOS. Los bloques de texto narrativo usan `max-w-[65ch]`.

4. **Los 5 Estados Obligatorios:** Todo componente interactivo implementa:
   - `Default`
   - `Hover` (`transition-all duration-200 ease-[var(--cp-ease-spring)]`)
   - `Active` (`active:scale-[0.98]`)
   - `Focus-Visible` (`focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cp-ring-focus)] focus-visible:ring-offset-2`)
   - `Disabled` (`disabled:opacity-40 disabled:pointer-events-none`)

5. **Theming Semántico (Cero Hardcode):** Nunca usar colores fijos de Tailwind como `bg-blue-600` o `text-gray-900` dentro de componentes base. Usar siempre tokens semánticos (`bg-[var(--cp-tint-primary)]`, `bg-[var(--cp-bg-surface)]`, `text-[var(--cp-label-primary)]`) para que cualquier proyecto pueda cambiar el tema con CSS variables.

6. **Radios Concéntricos:** Todo elemento anidado dentro de un contenedor con radio `R` y padding `P` debe usar radio `R - P`. Fórmula: `R_interno = max(0, R_externo - P_contenedor)`.

7. **Accesibilidad WCAG 2.2 AA:** Contraste mínimo `4.5:1` en texto normal y `3:1` en elementos UI. Soporte completo de teclado (`Tab`, `Escape`, `Enter`, flechas) y atributos `aria-*`.

8. **Sin Magic Numbers:** Todo espaciado pertenece a la escala de 4pt/8pt. Excepción solo para ajustes ópticos menores debidamente comentados.

## Arquitectura del Monorepo

```
cipline/
├── packages/
│   ├── tokens/           # @cipline/tokens
│   ├── tailwind-preset/  # @cipline/tailwind-preset
│   ├── core/             # @cipline/core (Hito 2)
│   └── ui/               # @cipline/ui (Hito 3+)
├── blocks/               # Bloques listos para copiar (Hito 5)
├── templates/            # Plantillas multipágina (Hito 5)
├── figma-system/         # tokens.json W3C + specs Figma
└── docs/                 # Sitio de documentación (Hito 6)
```

## Comandos del Monorepo

- `pnpm build` — Compila todos los paquetes.
- `pnpm dev` — Levanta el sitio de documentación interactiva.
- `pnpm lint` — Ejecuta ESLint + Stylelint en todo el monorepo.
- `pnpm test:a11y` — Playwright + axe-core: WCAG 2.2 AA, áreas táctiles ≥ 44px, cero overflow en 375/768/1440px.

## Theming Multiproyecto

Cada proyecto hijo sobreescribe únicamente los tokens de acento y radio en un bloque CSS:

```css
:root[data-theme="prichelco"] {
  --cp-tint-primary: #16A34A;
  --cp-tint-primary-hover: #15803D;
  --cp-tint-soft: rgba(22, 163, 74, 0.12);
  --cp-radius-card: 1.25rem;
}
```

Proyectos soportados: `default-apple`, `prichelco`, `sir`, `yateino`, `rights`.

## Checklist de Revisión por Componente

Antes de marcar cualquier componente como completo:
- [ ] Pasa los 5 estados interactivos
- [ ] Min 44×44px en todos los targets
- [ ] Funciona en Light Mode y Dark Mode sin ajustes extra
- [ ] HTML semántico + `aria-*` completos
- [ ] Navegación completa por teclado
- [ ] Cero valores mágicos fuera de escala 4pt/8pt
- [ ] Incluye comentarios de slots para paridad Figma
