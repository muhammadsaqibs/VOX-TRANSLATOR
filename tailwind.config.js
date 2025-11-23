module.exports = {
  content: [
    "./index.html",            // Vite ka main HTML file
    "./src/**/*.{js,jsx}"      // src folder ke sab JS/JSX files scan karega
  ],
  theme: {
    extend: { fontFamily: {
      sans: ["Inter", "sans-serif"],
    },},                 // Custom colors, spacing, fonts yahan add kar sakte ho
  },
  plugins: [],                  // Optional Tailwind plugins
}
