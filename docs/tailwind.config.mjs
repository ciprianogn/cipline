export default {
  content: ['./src/**/*.{astro,html,js,ts}'],
  darkMode: ['class', '[data-mode="dark"]'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', '"SF Pro Display"', 'Inter', 'Helvetica Neue', 'sans-serif'],
      },
    },
  },
};
