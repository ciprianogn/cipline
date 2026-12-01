import plugin from 'tailwindcss/plugin'

/**
 * Plugin: Concentric Radius
 * Genera utilidades .cp-radius-* alineadas con los tokens de @cipline/tokens,
 * más las utilidades de radio semántico por componente (btn, card, modal, badge).
 *
 * Fórmula concéntrica: R_interno = max(0, R_externo - P_contenedor)
 * Ejemplo: card (--cp-radius-card = 24px) + p-2 (8px) → hijo usa --cp-radius-md (16px)
 */
export const concentricRadius = plugin(function ({ addUtilities, theme }) {
  addUtilities({
    /* Escala de radios primitivos */
    '.cp-radius-xs':   { 'border-radius': 'var(--cp-radius-xs)' },
    '.cp-radius-sm':   { 'border-radius': 'var(--cp-radius-sm)' },
    '.cp-radius-md':   { 'border-radius': 'var(--cp-radius-md)' },
    '.cp-radius-lg':   { 'border-radius': 'var(--cp-radius-lg)' },
    '.cp-radius-xl':   { 'border-radius': 'var(--cp-radius-xl)' },
    '.cp-radius-2xl':  { 'border-radius': 'var(--cp-radius-2xl)' },
    '.cp-radius-pill': { 'border-radius': 'var(--cp-radius-pill)' },

    /* Radios semánticos por componente (siguen el tema activo) */
    '.cp-radius-btn':   { 'border-radius': 'var(--cp-radius-btn)' },
    '.cp-radius-input': { 'border-radius': 'var(--cp-radius-input, var(--cp-radius-sm))' },
    '.cp-radius-card':  { 'border-radius': 'var(--cp-radius-card)' },
    '.cp-radius-modal': { 'border-radius': 'var(--cp-radius-modal)' },
    '.cp-radius-badge': { 'border-radius': 'var(--cp-radius-badge)' },

    /* Squircle — super-ellipse estilo ícono de app iOS */
    '.cp-squircle': { 'border-radius': '22.5%' },
  })
})
