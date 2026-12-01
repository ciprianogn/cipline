import type { Config } from 'tailwindcss'
import { glassMaterials }   from './plugins/glass-materials'
import { concentricRadius } from './plugins/concentric-radius'
import { springMotion }     from './plugins/spring-motion'
import { touchTarget }      from './plugins/touch-target'

/**
 * @cipline/tailwind-preset — Preset para Tailwind CSS v3
 *
 * Uso en tailwind.config.ts del proyecto:
 *   import ciplinePreset from '@cipline/tailwind-preset'
 *   export default { presets: [ciplinePreset], ... }
 */
const ciplinePreset: Partial<Config> = {
  darkMode: ['class', '[data-mode="dark"]'],

  theme: {
    extend: {
      fontFamily: {
        sans: [
          '-apple-system',
          'BlinkMacSystemFont',
          '"SF Pro Display"',
          '"SF Pro Text"',
          'Inter',
          '"Helvetica Neue"',
          'system-ui',
          'sans-serif',
        ],
        mono: [
          '"SF Mono"',
          'ui-monospace',
          'SFMono-Regular',
          'Menlo',
          'Monaco',
          'Consolas',
          '"Liberation Mono"',
          'monospace',
        ],
      },

      colors: {
        /* Superficies y fondos — siempre referenciar tokens CSS */
        canvas:            'var(--cp-bg-canvas)',
        surface:           'var(--cp-bg-surface)',
        'surface-secondary': 'var(--cp-bg-surface-secondary)',
        'surface-elevated':  'var(--cp-bg-surface-elevated)',

        /* Texto */
        'label-primary':   'var(--cp-label-primary)',
        'label-secondary': 'var(--cp-label-secondary)',
        'label-tertiary':  'var(--cp-label-tertiary)',
        'label-inverse':   'var(--cp-label-inverse)',

        /* Acento (sigue el tema activo) */
        tint:              'var(--cp-tint-primary)',
        'tint-hover':      'var(--cp-tint-primary-hover)',
        'tint-active':     'var(--cp-tint-primary-active)',
        'tint-soft':       'var(--cp-tint-soft)',

        /* Estados semánticos */
        success:           'var(--cp-status-success)',
        'success-soft':    'var(--cp-status-success-soft)',
        warning:           'var(--cp-status-warning)',
        'warning-soft':    'var(--cp-status-warning-soft)',
        danger:            'var(--cp-status-danger)',
        'danger-soft':     'var(--cp-status-danger-soft)',
        info:              'var(--cp-status-info)',
        'info-soft':       'var(--cp-status-info-soft)',

        /* Separadores */
        separator:         'var(--cp-separator)',
        'separator-strong':'var(--cp-separator-strong)',
      },

      borderRadius: {
        'cp-xs':   'var(--cp-radius-xs)',
        'cp-sm':   'var(--cp-radius-sm)',
        'cp-md':   'var(--cp-radius-md)',
        'cp-lg':   'var(--cp-radius-lg)',
        'cp-xl':   'var(--cp-radius-xl)',
        'cp-2xl':  'var(--cp-radius-2xl)',
        'cp-pill': 'var(--cp-radius-pill)',
        'cp-btn':  'var(--cp-radius-btn)',
        'cp-card': 'var(--cp-radius-card)',
        'cp-modal':'var(--cp-radius-modal)',
        'cp-badge':'var(--cp-radius-badge)',
      },

      boxShadow: {
        'cp-sm':    'var(--cp-shadow-sm)',
        'cp-md':    'var(--cp-shadow-md)',
        'cp-lg':    'var(--cp-shadow-lg)',
        'cp-sheet': 'var(--cp-shadow-sheet)',
      },

      transitionTimingFunction: {
        spring:    'var(--cp-ease-spring)',
        'ios-sheet':'var(--cp-ease-ios-sheet)',
      },

      transitionDuration: {
        fast:    'var(--cp-duration-fast)',
        normal:  'var(--cp-duration-normal)',
        slow:    'var(--cp-duration-slow)',
        sheet:   'var(--cp-duration-sheet)',
      },

      minHeight: {
        touch: 'var(--cp-touch-min)',
      },

      minWidth: {
        touch: 'var(--cp-touch-min)',
      },

      maxWidth: {
        prose: 'var(--cp-prose-measure)',
      },

      /* Espaciado base 8pt — extendido sobre la escala Tailwind existente */
      spacing: {
        '4.5': '1.125rem',   /* 18px — uso óptico ocasional */
        '13':  '3.25rem',    /* 52px */
        '15':  '3.75rem',    /* 60px */
        '18':  '4.5rem',     /* 72px */
      },
    },
  },

  plugins: [
    glassMaterials,
    concentricRadius,
    springMotion,
    touchTarget,
  ],
}

export default ciplinePreset
