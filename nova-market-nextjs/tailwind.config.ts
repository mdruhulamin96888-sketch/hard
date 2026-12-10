import type { Config } from "tailwindcss";
const config: Config = { content: ["./app/**/*.{js,ts,jsx,tsx}"], theme: { extend: { colors: { ink:"#172033", brand:"#5b5ce2", mint:"#dff7ef" }, boxShadow:{soft:"0 12px 40px rgba(23,32,51,.08)"} } }, plugins: [] };
export default config;
