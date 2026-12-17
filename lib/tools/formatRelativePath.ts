import normalizePath from "normalize-path";

import { formatValue } from "./formatValue.js";

/**
 * Formats the relative `path` of a module as an import specifier.
 *
 * @param path Relative path of the module.
 * @param url Whether to write the specifier as a URL, with `%`, `#` and `?` percent-encoded, as Node resolves it.
 * @returns The specifier, as a string literal.
 */
export function formatRelativePath(path: string, url = false) {
  const normalizedPath = normalizePath(path, false);
  return formatValue(
    `./${url ? normalizedPath.replace(URL_CHARACTER_PATTERN, encodeURIComponent) : normalizedPath}`,
  );
}

/**
 * Characters of a file path that have another meaning in a URL.
 */
const URL_CHARACTER_PATTERN = /[#%?]/g;
