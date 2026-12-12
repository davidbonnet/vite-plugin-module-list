import type { ModuleListOptions } from "../types";

import { loadFormatter } from "./loadFormatter.js";

/**
 * Formats the generated `moduleList` that is written at `outputPath`.
 *
 * Uses the `format` callback if it is provided. Otherwise, unless `formatOptions` is `false`, uses the first installed formatter (oxfmt, then Prettier) with `formatOptions`. If none applies, returns `moduleList` as is.
 *
 * @param moduleList Generated module list.
 * @param outputPath Path of the written module.
 * @param formatOptions Options of the installed formatter, or `false` to not use it.
 * @param format Custom formatter, used instead of the installed formatters.
 * @returns The formatted module list.
 */
export async function formatModuleList(
  moduleList: string,
  outputPath: string,
  formatOptions: ModuleListOptions["formatOptions"] = {},
  format?: ModuleListOptions["format"],
): Promise<string> {
  if (format !== undefined) {
    return format(moduleList, outputPath);
  }
  if (formatOptions === false) {
    return moduleList;
  }
  const formatter = await loadFormatter();
  return formatter === undefined
    ? moduleList
    : formatter(moduleList, outputPath, formatOptions);
}
