import { FORMATTER_LOADER_LIST } from "../constants.js";
import type { Formatter, FormatterLoader } from "../types";

import { isModuleNotFoundError } from "./isModuleNotFoundError.js";

/**
 * Loads the first installed formatter of `loaderList`.
 *
 * @param loaderList Formatter loaders, in order of preference. Defaults to oxfmt, then Prettier.
 * @returns The first formatter whose package is installed, or `undefined` if none is installed.
 */
export function loadFormatter(
  loaderList: readonly FormatterLoader[] = FORMATTER_LOADER_LIST,
): Promise<Formatter | undefined> {
  return loaderList.reduce<Promise<Formatter | undefined>>(
    async (previousFormatter, { load, name }) =>
      (await previousFormatter) ??
      load().catch((error: unknown) => {
        if (isModuleNotFoundError(error, name)) {
          return undefined;
        }
        throw error;
      }),
    Promise.resolve(undefined),
  );
}
