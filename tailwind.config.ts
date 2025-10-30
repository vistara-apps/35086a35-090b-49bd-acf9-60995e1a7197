import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "hsl(240, 10%, 4%)",
        surface: "hsl(240, 10%, 8%)",
        accent: "hsl(43, 96%, 60%)",
        primary: "hsl(43, 96%, 50%)",
        textLight: "hsl(240, 10%, 90%)",
        textDark: "hsl(0, 0%, 10%)",
      },
      borderRadius: {
        lg: "16px",
        md: "10px",
        sm: "6px",
      },
      boxShadow: {
        card: "0 8px 24px hsla(43, 96%, 50%, 0.12)",
        button: "0 4px 12px hsla(43, 96%, 50%, 0.2)",
      },
    },
  },
  plugins: [],
};

export default config;
