/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        leather: {
          50: "#faf5f0",
          100: "#f0e3d5",
          200: "#e0c4a6",
          300: "#cda078",
          400: "#b98456",
          500: "#a06a3f",
          600: "#835434",
          700: "#68412c",
          800: "#4a2e21",
          900: "#332018",
        },
        rawhide: "#8a5a3a",
        cream: "#f7efe3",
        star: "#c9a86a",
        texasred: "#b5312f",
        texasnavy: "#1c2b3a",
      },
      fontFamily: {
        display: ["'Bebas Neue'", "system-ui", "sans-serif"],
        body: ["'Inter'", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "leather-grain":
          "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.05), transparent 40%), radial-gradient(circle at 80% 60%, rgba(0,0,0,0.15), transparent 45%)",
      },
    },
  },
  plugins: [],
};
