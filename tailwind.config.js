/** Tailwind config for ClipFlow.
 * Previously inlined for the Play CDN; now used to prebuild app.css:
 *   npx tailwindcss -c tailwind.config.js -i src.css -o app.css --minify
 */
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html'],
  theme: {
    extend: {
      colors: {
        "primary": "#007aff",
        "primary-container": "#e5f1ff",
        "on-primary-container": "#003d73",
        "on-primary": "#ffffff",
        "surface": "#fbfbfa",
        "surface-container-lowest": "#ffffff",
        "surface-container-low": "#f5f5f3",
        "surface-container": "#eeeeec",
        "surface-container-high": "#e6e6e3",
        "on-surface": "#1d1d1f",
        "on-surface-variant": "#6e6e73",
        "outline": "#8e8e93",
        "outline-variant": "#d2d2d7",
        "secondary": "#4f616a",
        "secondary-container": "#cfe3ee",
        "tertiary": "#725c00",
        "tertiary-container": "#ffe07c",
        "error": "#ba1a1a"
      },
      fontFamily: {
        "body-md": ["Noto Sans TC", "Plus Jakarta Sans", "sans-serif"],
        "headline-md": ["Noto Sans TC", "Quicksand", "sans-serif"],
      }
    }
  },
  plugins: [require('@tailwindcss/forms')],
}
