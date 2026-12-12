/**
 * Options of the formatter used to format the written module: oxfmt if it is installed, otherwise Prettier.
 *
 * The options listed here are supported by both formatters. Other options are passed as is to the formatter in use.
 *
 * @see {@link https://oxc.rs/docs/guide/usage/formatter/config-file-reference | oxfmt options}
 * @see {@link https://prettier.io/docs/options | Prettier options}
 */
export type FormatOptions = {
  /**
   * Include parentheses around a sole arrow function parameter.
   */
  arrowParens?: "always" | "avoid";
  /**
   * Put the `>` of a multi-line element at the end of the last line instead of on the next line.
   */
  bracketSameLine?: boolean;
  /**
   * Print spaces between brackets in object literals.
   */
  bracketSpacing?: boolean;
  /**
   * Use single quotes instead of double quotes in JSX.
   */
  jsxSingleQuote?: boolean;
  /**
   * Line length at which the formatter wraps lines.
   */
  printWidth?: number;
  /**
   * When to quote object property names.
   */
  quoteProps?: "as-needed" | "consistent" | "preserve";
  /**
   * Print semicolons at the ends of statements.
   */
  semi?: boolean;
  /**
   * Use single quotes instead of double quotes.
   */
  singleQuote?: boolean;
  /**
   * Number of spaces per indentation level.
   */
  tabWidth?: number;
  /**
   * Print trailing commas wherever possible in multi-line comma-separated syntactic structures.
   */
  trailingComma?: "all" | "es5" | "none";
  /**
   * Indent lines with tabs instead of spaces.
   */
  useTabs?: boolean;
  /**
   * Any other option supported by the formatter in use.
   */
  [option: string]: unknown;
};
