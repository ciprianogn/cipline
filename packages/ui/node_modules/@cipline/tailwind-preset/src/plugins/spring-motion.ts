import plugin from 'tailwindcss/plugin'

/**
 * Plugin: Spring Motion
 * Genera utilidades de transición y animación con física de resorte (Apple HIG).
 * Curvas: --cp-ease-spring (elemento genérico), --cp-ease-ios-sheet (sheets/drawers).
 */
export const springMotion = plugin(function ({ addUtilities, matchUtilities, theme }) {
  addUtilities({
    /* Transición spring para elementos interactivos */
    '.transition-spring': {
      'transition-property': 'all',
      'transition-timing-function': 'var(--cp-ease-spring)',
      'transition-duration': 'var(--cp-duration-normal)',
    },
    '.transition-spring-fast': {
      'transition-property': 'all',
      'transition-timing-function': 'var(--cp-ease-spring)',
      'transition-duration': 'var(--cp-duration-fast)',
    },
    '.transition-spring-slow': {
      'transition-property': 'all',
      'transition-timing-function': 'var(--cp-ease-spring)',
      'transition-duration': 'var(--cp-duration-slow)',
    },

    /* Transición específica para Sheet / Drawer */
    '.transition-sheet': {
      'transition-property': 'transform, opacity',
      'transition-timing-function': 'var(--cp-ease-ios-sheet)',
      'transition-duration': 'var(--cp-duration-sheet)',
    },

    /* Respuesta táctil al presionar */
    '.active-press': {
      '&:active': {
        transform: 'scale(0.98)',
      },
    },
    '.active-press-sm': {
      '&:active': {
        transform: 'scale(0.96)',
      },
    },

    /* Ease spring como timing function aislada */
    '.ease-spring': {
      'transition-timing-function': 'var(--cp-ease-spring)',
    },
    '.ease-ios-sheet': {
      'transition-timing-function': 'var(--cp-ease-ios-sheet)',
    },

    /* Duraciones nombradas */
    '.duration-instant': { 'transition-duration': 'var(--cp-duration-instant)' },
    '.duration-fast':    { 'transition-duration': 'var(--cp-duration-fast)' },
    '.duration-normal':  { 'transition-duration': 'var(--cp-duration-normal)' },
    '.duration-slow':    { 'transition-duration': 'var(--cp-duration-slow)' },
    '.duration-sheet':   { 'transition-duration': 'var(--cp-duration-sheet)' },
  })
})
