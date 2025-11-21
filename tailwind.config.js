/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './layout/**/*.liquid',
    './sections/**/*.liquid',
    './snippets/**/*.liquid',
    './templates/**/*.liquid',
    './blocks/**/*.liquid',
    './assets/**/*.js'
  ],
  theme: {
    extend: {
      // Bạn có thể extend theme của Tailwind ở đây
      // để phù hợp với theme Horizon hiện tại
      colors: {
        // Có thể map với CSS variables của theme
      },
      fontFamily: {
        // Có thể map với fonts của theme
      },
    },
  },
  plugins: [],
  // Giữ lại base styles của theme Horizon
  corePlugins: {
    preflight: false, // Tắt Tailwind preflight để tránh conflict với base.css
  },
}
