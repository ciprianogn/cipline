import plugin from 'tailwindcss/plugin'

/**
 * Plugin: Touch Target
 * Garantiza cumplimiento de ergonomía táctil Apple HIG (mínimo 44×44px).
 * Genera .cp-touch, .cp-touch-sm, .cp-input-safe y utilidades de separación mínima.
 */
export const touchTarget = plugin(function ({ addUtilities }) {
  addUtilities({
    /* Área táctil mínima Apple HIG */
    '.cp-touch': {
      'min-height': 'var(--cp-touch-min)',   /* 44px */
      'min-width':  'var(--cp-touch-min)',   /* 44px */
    },

    /* Área táctil reducida (solo altura, para elementos inline) */
    '.cp-touch-h': {
      'min-height': 'var(--cp-touch-min)',
    },

    /* Campo de texto seguro para Safari iOS (evita zoom automático) */
    '.cp-input-safe': {
      'font-size':   'var(--cp-input-safe-size)',  /* max(1rem, 16px) */
      'min-height':  'var(--cp-touch-min)',
    },

    /* Medida de lectura óptima */
    '.cp-prose-measure': {
      'max-width': 'var(--cp-prose-measure)',   /* 65ch */
    },

    /* Separación mínima entre targets adyacentes (8px gap) */
    '.cp-gap-targets': {
      'gap': '0.5rem',   /* 8px */
    },

    /* Contenedor interactivo con feedback visual completo */
    '.cp-interactive': {
      'transition':                   'all var(--cp-duration-fast) var(--cp-ease-spring)',
      'cursor':                       'pointer',
      '-webkit-tap-highlight-color':  'transparent',
      'user-select':                  'none',
      'min-height':                   'var(--cp-touch-min)',

      '&:hover': {
        'opacity': '0.9',
      },
      '&:active': {
        'transform': 'scale(0.98)',
      },
      '&:focus-visible': {
        'outline':              'none',
        'box-shadow':           '0 0 0 2px var(--cp-bg-canvas), 0 0 0 4px var(--cp-ring-focus)',
      },
      '&:disabled, &[aria-disabled="true"]': {
        'opacity':         '0.4',
        'pointer-events':  'none',
        'cursor':          'not-allowed',
      },
    },

    /* Tipografía display */
    '.cp-large-title': {
      'font-size':       'clamp(2rem, 4vw, 2.75rem)',
      'font-weight':     '700',
      'letter-spacing':  '-0.025em',
      'line-height':     '1.1',
      'font-family':     'var(--cp-font-sans)',
    },
    '.cp-title-1': {
      'font-size':       'clamp(1.5rem, 3vw, 2rem)',
      'font-weight':     '700',
      'letter-spacing':  '-0.02em',
      'line-height':     '1.15',
    },
    '.cp-title-2': {
      'font-size':       'clamp(1.25rem, 2.5vw, 1.5rem)',
      'font-weight':     '600',
      'letter-spacing':  '-0.015em',
      'line-height':     '1.2',
    },
    '.cp-caption': {
      'font-size':       '0.75rem',
      'font-weight':     '500',
      'letter-spacing':  '0.01em',
      'line-height':     '1.4',
      'color':           'var(--cp-label-secondary)',
    },
  })
})
