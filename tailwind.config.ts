import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        papan: "#F4F6F8",
        tinta: "#131C26",
        tintaRedup: "#415060",
        dinas: "#184E77",
        dinasTekan: "#103754",
        garis: "#64748B",
        aksenLatar: "#FFF4E5",
        aksenTeks: "#7C2D12",
      },
    },
  },
  plugins: [],
};

export default config;
