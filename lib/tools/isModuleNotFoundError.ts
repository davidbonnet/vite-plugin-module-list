/**
 * Checks whether `error` reports that the package `name` itself could not be found.
 * Errors about other missing modules, such as a missing dependency of that package, do not match.
 *
 * @param error Error thrown when importing or requiring a module.
 * @param name Name of the package.
 * @returns `true` if `error` reports that the package `name` is not installed.
 */
export function isModuleNotFoundError(error: unknown, name: string): boolean {
  return (
    error instanceof Error &&
    "code" in error &&
    (error.code === "ERR_MODULE_NOT_FOUND" ||
      error.code === "MODULE_NOT_FOUND") &&
    error.message.includes(`'${name}'`)
  );
}
