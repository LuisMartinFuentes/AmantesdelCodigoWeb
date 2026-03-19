/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./App.{js,jsx,ts,tsx}",
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        background: '#121212',
        surface: 'rgba(255, 255, 255, 0.05)',
        surfaceHighlight: 'rgba(255, 255, 255, 0.1)',
        border: 'rgba(255, 255, 255, 0.1)',
        text: '#E0E0E0',
        textMuted: '#A0A0A0',
        coral: '#FF7F50',
        amber: '#FFBF00',
        cyan: '#00CED1',
      },
      fontFamily: {
        inter: ['Inter_400Regular', 'sans-serif'],
        interSemi: ['Inter_600SemiBold', 'sans-serif'],
        interBold: ['Inter_700Bold', 'sans-serif'],
        fira: ['FiraCode_400Regular', 'monospace'],
        firaSemi: ['FiraCode_600SemiBold', 'monospace'],
      }
    },
  },
  plugins: [],
}
