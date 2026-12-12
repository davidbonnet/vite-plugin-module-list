/** @type {import('typedoc').TypeDocOptions} */
module.exports = {
  entryPoints: ["lib/main.ts"],
  excludeExternals: true,
  excludeInternal: false,
  excludeNotDocumented: false,
  excludeReferences: false,
  hideGenerator: true,
  out: "doc",
  plugin: ["typedoc-plugin-markdown"],
  readme: "none",
  tsconfig: "./tsconfig.package.json",
};
