/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./pages/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0B1E1F",
        panel: "#0F3538",
        panel2: "#134548",
        teal: "#1F7A7D",
        mist: "#EAF3F2",
        paper: "#F6FAF9",
        amber: "#D98E3A",
        rose: "#C4574B",
        moss: "#3F8F5F",
        line: "#DCE7E5",
      },
      fontFamily: {
        display: ["Space Grotesk", "system-ui", "sans-serif"],
        body: ["Inter", "system-ui", "sans-serif"],
        mono: ["IBM Plex Mono", "monospace"],
      },
      borderRadius: {
        card: "10px",
      },
    },
  },
  plugins: [],
};
