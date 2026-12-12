import type { FormatterLoader } from "../types";

/**
 * Supported formatters, in order of preference.
 */
export const FORMATTER_LOADER_LIST: readonly FormatterLoader[] = [
  {
    async load() {
      const { format } = await import("oxfmt");
      return async (code, filePath, options) => {
        const { code: formattedCode, errors } = await format(
          filePath,
          code,
          options,
        );
        const errorList = errors.filter(
          ({ severity }) => String(severity) === "Error",
        );
        if (errorList.length > 0) {
          throw new Error(
            `Could not format "${filePath}" with oxfmt: ${errorList
              .map(({ message }) => message)
              .join("\n")}`,
          );
        }
        return formattedCode;
      };
    },
    name: "oxfmt",
  },
  {
    async load() {
      const { format } = await import("prettier");
      return (code, filePath, options) =>
        format(code, { filepath: filePath, ...options });
    },
    name: "prettier",
  },
];
