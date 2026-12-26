import type { Config } from "tailwindcss";
export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: { extend: { colors: { ink: "#14213d", teal: { DEFAULT: "#0f766e", dark: "#115e59" }, sand: "#f7f3ea" } } },
  plugins: [],
} satisfies Config;
