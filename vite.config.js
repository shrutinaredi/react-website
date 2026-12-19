import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Absolute asset paths for Vercel (so /projects/ and other deep links load correctly).
// The hash-router preview build uses relative paths so it works from any folder.
export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_HASH_ROUTER ? "./" : "/",
});
