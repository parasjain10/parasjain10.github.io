import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// For the personal user site `parasjain10.github.io`, the app is served at the
// domain root, so `base: '/'` is correct. If you ever move this to a project
// repo (e.g. `parasjain10/portfolio`), change to `base: '/portfolio/'`.
export default defineConfig({
  base: "/",
  plugins: [react()],
});
