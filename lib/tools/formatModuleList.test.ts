import { expect, test, vi } from "vitest";

import { formatModuleList } from "./formatModuleList.js";

const MODULE_LIST = 'export default [{path:"a",module:()=>import("./a")}]';
const OUTPUT_PATH = "/root/path/main.ts";

test("formats with the format callback", async () => {
  const format = vi.fn<
    (moduleList: string, outputPath: string) => Promise<string>
  >(async () => "formatted");
  expect(await formatModuleList(MODULE_LIST, OUTPUT_PATH, {}, format)).toBe(
    "formatted",
  );
  expect(format).toHaveBeenCalledWith(MODULE_LIST, OUTPUT_PATH);
});

test("ignores formatOptions when the format callback is set", async () => {
  const format = async () => "formatted";
  expect(await formatModuleList(MODULE_LIST, OUTPUT_PATH, false, format)).toBe(
    "formatted",
  );
  // The installed formatter would reject this option
  expect(
    await formatModuleList(
      MODULE_LIST,
      OUTPUT_PATH,
      { experimentalTernaries: true },
      format,
    ),
  ).toBe("formatted");
});

test("rejects when the format callback rejects", async () => {
  await expect(
    formatModuleList(MODULE_LIST, OUTPUT_PATH, {}, async () => {
      throw new Error("Invalid code");
    }),
  ).rejects.toThrow("Invalid code");
});

test("returns the module list as is when formatOptions is false", async () => {
  expect(await formatModuleList(MODULE_LIST, OUTPUT_PATH, false)).toBe(
    MODULE_LIST,
  );
});

test("formats with the installed formatter by default", async () => {
  expect(await formatModuleList(MODULE_LIST, OUTPUT_PATH)).toBe(
    'export default [{ path: "a", module: () => import("./a") }];\n',
  );
});

test("passes formatOptions to the installed formatter", async () => {
  expect(
    await formatModuleList(MODULE_LIST, OUTPUT_PATH, {
      semi: false,
      singleQuote: true,
    }),
  ).toBe("export default [{ path: 'a', module: () => import('./a') }]\n");
});
