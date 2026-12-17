/**
 * TypeScript mode.
 */
export type ModeTs = {
  /**
   * Generate a TypeScript module.
   */
  language: "ts";
  /**
   * Generate a module that dynamically imports the module.
   */
  dynamic?: true;
  /**
   * Include the module file name extension when importing the module.
   * Can be set to "js" to use this file extension instead of "ts".
   */
  extension?: true | "js";
  /**
   * Use the `type` keyword when importing the module.
   */
  type?: true;
  /**
   * Write the import specifiers as URLs, with `%`, `#` and `?` percent-encoded, which is how Node resolves them when it loads the module list without a bundler. Without it, the specifiers are file paths, which is how Vite resolves them.
   */
  url?: true;
};
