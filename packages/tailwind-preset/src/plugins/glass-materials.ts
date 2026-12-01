import plugin from 'tailwindcss/plugin'

/**
 * Plugin: Glass Materials
 * Genera utilidades .cp-glass, .cp-glass-thin, .cp-glass-ultra-thin, .cp-glass-thick
 * con backdrop-filter y background usando los tokens CSS de @cipline/tokens.
 */
export const glassMaterials = plugin(function ({ addUtilities }) {
  addUtilities({
    '.cp-glass': {
      'background-color': 'var(--cp-glass-regular)',
      'backdrop-filter': 'blur(var(--cp-glass-blur)) saturate(var(--cp-glass-saturate))',
      '-webkit-backdrop-filter': 'blur(var(--cp-glass-blur)) saturate(var(--cp-glass-saturate))',
    },
    '.cp-glass-thin': {
      'background-color': 'var(--cp-glass-thin)',
      'backdrop-filter': 'blur(var(--cp-glass-blur)) saturate(var(--cp-glass-saturate))',
      '-webkit-backdrop-filter': 'blur(var(--cp-glass-blur)) saturate(var(--cp-glass-saturate))',
    },
    '.cp-glass-ultra-thin': {
      'background-color': 'var(--cp-glass-ultra-thin)',
      'backdrop-filter': 'blur(var(--cp-glass-blur)) saturate(var(--cp-glass-saturate))',
      '-webkit-backdrop-filter': 'blur(var(--cp-glass-blur)) saturate(var(--cp-glass-saturate))',
    },
    '.cp-glass-thick': {
      'background-color': 'var(--cp-glass-thick)',
      'backdrop-filter': 'blur(var(--cp-glass-blur)) saturate(var(--cp-glass-saturate))',
      '-webkit-backdrop-filter': 'blur(var(--cp-glass-blur)) saturate(var(--cp-glass-saturate))',
    },
  })
})
