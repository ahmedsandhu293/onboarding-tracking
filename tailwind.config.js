/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./App.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}"
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      fontFamily: {
        mulish: ["Mulish_400Regular"],
        mulishMedium: ["Mulish_500Medium"],
        mulishSemiBold: ["Mulish_600SemiBold"],
        mulishBold: ["Mulish_700Bold"],
      },
    },
  },
  plugins: [],
};
