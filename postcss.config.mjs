const config = {
  plugins: ["@tailwindcss/postcss"],
  tailwindcss: {
    colors: {
      lightHover: "#fcf4ff",
      darkHover: '#2a004a',
      darkTheme: '#11001F'
    },
    fontFamily: {
      Outfit: ["Outfit", "sans-serif"],
      Ovo: ["Ovo", "monospace"],
    },

    boxShadow: {
      'black': '4px 4px 0 #000',
      'white': '4px 4px 0 #fff',
    },
  },
};

export default config;
