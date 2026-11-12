import { defineConfig, type HmrContext } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";
import { syncDesign } from "./scripts/design-system.mjs";

syncDesign();

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [
    {
      name: "documented-design-system",
      buildStart() { syncDesign(); },
      handleHotUpdate({ file, server }: HmrContext) {
        if (!file.endsWith("/design.md")) return;
        syncDesign();
        server.ws.send({ type: "full-reload" });
      },
    },
    react(), mode === "development" && componentTagger(),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
