/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#101959",
        pink: "#da01fa",
        customPurple: "#7f4ce4",
        textPrimary: "#9ca3af",
      },
      fontFamily: {
        poppins: ["Poppins", "sans-serif"],
        montserrat: ["Montserrat", "sans-serif"],
        lato: ["Lato", "sans-serif"],
        merriweather: ["Merriweather", "serif"],
        inter: ["Inter", "sans-serif"],
      },
      boxShadow: {
        "purple-glow": "0 4px 12px 0 rgba(127, 76, 228, 0.6)", // subtle glow
        "purple-glow0": "0 4px 8px 0 rgba(127, 76, 228, 0.6)", // subtle glow
        "purple-glow1": "0 4px 16px 0 rgba(127, 76, 228, 0.6)", // subtle glow
        "purple-glow2": "0 4px 20px 0 rgba(127, 76, 228, 0.6)", // subtle glow
      },
    },
  },
  plugins: [],
};
