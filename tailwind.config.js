const blue = {
  50: "#f2f7fd",
  100: "#e3eefb",
  200: "#c1dcf6",
  300: "#8bc0ee",
  400: "#4d9fe2",
  500: "#2683d0",
  600: "#1767b1",
  700: "#14528f",
  800: "#154676",
  900: "#163c63",
  950: "#0f2742",
};

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
    "./features/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  important: true,
  theme: {
    extend: {
      colors: {
        blue,
        background: blue[50],
        foreground: blue[950],
        card: "#ffffff",
        "card-foreground": blue[950],
        popover: "#ffffff",
        "popover-foreground": blue[950],
        primary: blue[600],
        "primary-foreground": "#ffffff",
        secondary: blue[100],
        "secondary-foreground": blue[800],
        muted: blue[100],
        "muted-foreground": blue[700],
        accent: blue[100],
        "accent-foreground": blue[800],
        destructive: "#b91c1c",
        "destructive-foreground": "#ffffff",
        border: blue[200],
        input: blue[200],
        ring: blue[400],
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
