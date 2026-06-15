/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  theme: {
    extend: {
      colors: {
        notion: {
          gray: "#787774",
          brown: "#9f6b53",
          orange: "#d9730d",
          yellow: "#ca8a04",
          green: "#448361",
          blue: "#0b6e99",
          purple: "#6940a5",
          pink: "#c42978",
          red: "#d13f3f",
          default: "#37352f",
        },
      },
    },
  },
  plugins: [],
};
