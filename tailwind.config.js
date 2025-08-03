/** @type {import('tailwindcss').Config} */
module.exports = {
  // The content paths are important to specify where Tailwind should look for class names.
  content: [
    "./App.{js,jsx,ts,tsx}",
    "./screens/**/*.{js,jsx,ts,tsx}",
    "./navigation/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      // These are the updated custom colors from your design.
      colors: {
        'primary-dark': '#06141B',
        'secondary-dark': '#11212D',
        'accent-dark': '#253745',
        'accent-medium': '#4A5C6A',
        'accent-light': '#9BABAB',
        'primary-light': '#CCD0CF',
      }
    },
  },
  // This is the essential line that loads the NativeWind preset.
  presets: [require("nativewind/preset")],
  plugins: [],
};
