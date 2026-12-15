import { defineConfig } from "vite";
import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import babel from "@rolldown/plugin-babel";
import path from "path";

// https://vitejs.dev/config/
export default defineConfig({
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset({ target: "18" })] }),
  ],
  build: {
    rolldownOptions: {
      output: {
        // React em chunk próprio: muda pouco, então fica em cache entre deploys.
        // (o Motion não entra aqui: forçar um chunk juntaria o `domAnimation` ao bundle inicial)
        codeSplitting: {
          groups: [
            {
              name: "react",
              test: /node_modules[\\/](react|react-dom|react-router|react-router-dom|scheduler)[\\/]/,
            },
          ],
        },
      },
    },
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
