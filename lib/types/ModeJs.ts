/**
 * JavaScript mode.
 */
export type ModeJs = {
  /**
   * Generate a JavaScript module.
   */
  language: "js";
  /**
   * Generate a module that dynamically imports the module.
   */
  dynamic?: true;
  /**
   * Include the module file name extension when importing the module.
   */
  extension?: true;
  /**
   * Write the import specifiers as URLs, with `%`, `#` and `?` percent-encoded, which is how Node resolves them when it loads the module list without a bundler. Without it, the specifiers are file paths, which is how Vite resolves them.
   */
  url?: true;
};
