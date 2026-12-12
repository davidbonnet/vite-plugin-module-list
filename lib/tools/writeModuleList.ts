import { writeFile } from "fs/promises";

import type { Mode, ModuleListOptions } from "../types";

import { formatModuleList } from "./formatModuleList.js";
import { generateModuleList } from "./generateModuleList.js";
import { readModule } from "./readModule.js";
import { readModuleList } from "./readModuleList.js";

export async function writeModuleList(
  rootPath: NonNullable<ModuleListOptions["rootPath"]>,
  includeExtensions: NonNullable<ModuleListOptions["includeExtensions"]>,
  include: NonNullable<ModuleListOptions["include"]>,
  exclude: NonNullable<ModuleListOptions["exclude"]>,
  outputPath: NonNullable<ModuleListOptions["outputPath"]>,
  formatOptions: ModuleListOptions["formatOptions"] = {},
  mode: Mode,
  recursive: boolean = false,
  format?: ModuleListOptions["format"],
) {
  const moduleList = generateModuleList(
    await readModuleList(
      rootPath,
      includeExtensions,
      include,
      exclude,
      outputPath,
      recursive,
    ),
    rootPath,
    outputPath,
    mode,
  );
  const moduleListContent = await formatModuleList(
    moduleList,
    outputPath,
    formatOptions,
    format,
  );
  const previousModuleListContent = await readModule(outputPath);
  if (moduleListContent === previousModuleListContent) {
    return;
  }
  await writeFile(outputPath, moduleListContent);
}
