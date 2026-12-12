import type { FormatOptions } from "./FormatOptions";

/**
 * Formats the `code` of the file at `filePath` with the provided `options`.
 */
export type Formatter = (
  code: string,
  filePath: string,
  options: FormatOptions,
) => Promise<string>;
