import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: "class", // ✅ enables toggling dark mode by adding `dark` class
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#22C55E', // Green button color
        sidebar: '#ECFDF5', // Sidebar background for light mode
        darkSidebar: '#1E293B', // Optional darker sidebar
      },
    },
  },
  plugins: [],
};

export default config;
