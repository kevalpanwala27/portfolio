import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

// Unit tests: `npm test`. Plain Node, no browser and no network.
export default defineConfig({
  resolve: {
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
  },
  test: {
    environment: "node",
    include: ["tests/unit/**/*.test.{ts,tsx}"],
    restoreMocks: true,
    unstubEnvs: true,
    unstubGlobals: true,
  },
});
