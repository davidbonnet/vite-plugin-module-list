import { defineConfig } from "oxfmt";

export default defineConfig({
  ignorePatterns: [
    ".cache/",
    ".nova/",
    ".vscode/",
    ".zed/",
    "dist/",
    "doc/",
    "node_modules/",
    "public/",
    "vite/",
  ],
  printWidth: 80,
  sortImports: {},
  sortPackageJson: false,
  sortTailwindcss: {
    functions: ["clsx"],
    stylesheet: "./src/client/main.css",
  },
});
