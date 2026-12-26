/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        mwc: {
          black: "#0d0d0d",
          ink: "#161616",
          gray: "#5c5c5c",
          light: "#f4f4f4",
          line: "#e2e2e2",
          gold: "#b08d3e",
          "gold-dark": "#96762f",
          "gold-light": "#e6c87e",
          live: "#c8102e",
        },
      },
      fontFamily: {
        display: ['"Oswald"', '"Noto Sans Myanmar"', "sans-serif"],
        sans: ['"Source Sans 3"', '"Noto Sans Myanmar"', "system-ui", "sans-serif"],
        myanmar: ['"Noto Sans Myanmar"', '"Source Sans 3"', "sans-serif"],
      },
      maxWidth: {
        wrap: "1240px",
      },
    },
  },
  plugins: [],
};
