import type { Formatter } from "./Formatter";

/**
 * Loads a formatter provided by the package `name`.
 */
export type FormatterLoader = {
  /**
   * Loads the formatter. Rejects with a module-not-found error if the package is not installed.
   */
  load: () => Promise<Formatter>;
  /**
   * Name of the package that provides the formatter.
   */
  name: string;
};
