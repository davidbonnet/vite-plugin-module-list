import { expect, test } from "vitest";

import { FORMATTER_LOADER_LIST } from "../constants.js";
import type { Formatter, FormatterLoader } from "../types";
import { loadFormatter } from "./loadFormatter.js";

/**
 * Error thrown by `import()` when the package `name` is not installed.
 */
function moduleNotFoundError(name: string) {
  return Object.assign(
    new Error(`Cannot find package '${name}' imported from /root/path/main.js`),
    { code: "ERR_MODULE_NOT_FOUND" },
  );
}

/**
 * Loader of a formatter that returns `output`.
 */
function installedLoader(name: string, output: string): FormatterLoader {
  return {
    load: async () => async () => output,
    name,
  };
}

/**
 * Loader of a formatter whose package is not installed.
 */
function missingLoader(name: string): FormatterLoader {
  return {
    load: async () => {
      throw moduleNotFoundError(name);
    },
    name,
  };
}

async function format(formatter: Formatter | undefined) {
  return formatter?.("a=1", "/root/path/main.ts", {});
}

test("loads the first formatter when it is installed", async () => {
  const formatter = await loadFormatter([
    installedLoader("oxfmt", "oxfmt"),
    {
      load: async () => {
        throw new Error("Loads the next formatter");
      },
      name: "prettier",
    },
  ]);
  expect(await format(formatter)).toBe("oxfmt");
});

test("loads the next formatter when the first one is not installed", async () => {
  const formatter = await loadFormatter([
    missingLoader("oxfmt"),
    installedLoader("prettier", "prettier"),
  ]);
  expect(await format(formatter)).toBe("prettier");
});

test("recognizes module-not-found errors from CommonJS", async () => {
  const formatter = await loadFormatter([
    {
      load: async () => {
        throw Object.assign(
          new Error("Cannot find module 'oxfmt'\nRequire stack:\n- /root"),
          { code: "MODULE_NOT_FOUND" },
        );
      },
      name: "oxfmt",
    },
    installedLoader("prettier", "prettier"),
  ]);
  expect(await format(formatter)).toBe("prettier");
});

test("returns undefined when no formatter is installed", async () => {
  expect(
    await loadFormatter([missingLoader("oxfmt"), missingLoader("prettier")]),
  ).toBeUndefined();
});

test("rethrows when a dependency of an installed formatter is missing", async () => {
  await expect(
    loadFormatter([
      {
        load: async () => {
          throw moduleNotFoundError("tinypool");
        },
        name: "oxfmt",
      },
      installedLoader("prettier", "prettier"),
    ]),
  ).rejects.toThrow("'tinypool'");
});

test("rethrows other loading errors", async () => {
  await expect(
    loadFormatter([
      {
        load: async () => {
          throw new Error("Native binding not found");
        },
        name: "oxfmt",
      },
      installedLoader("prettier", "prettier"),
    ]),
  ).rejects.toThrow("Native binding not found");
});

test("prefers oxfmt over Prettier by default", async () => {
  const formatter = await loadFormatter();
  // Only oxfmt rejects this Prettier option
  await expect(
    formatter?.("a=1", "/root/path/main.ts", { experimentalTernaries: true }),
  ).rejects.toThrow('Could not format "/root/path/main.ts" with oxfmt');
});

test.each(FORMATTER_LOADER_LIST.map(({ load, name }) => [name, load]))(
  "formats TypeScript and CSS with %s",
  async (_, load) => {
    const formatter = await load();
    expect(
      await formatter(
        'export default [{path:"a",module:()=>import("./a")}]',
        "/root/path/main.ts",
        { semi: false, singleQuote: true },
      ),
    ).toBe("export default [{ path: 'a', module: () => import('./a') }]\n");
    expect(
      await formatter('@import "./a.css"', "/root/path/main.css", {
        singleQuote: true,
      }),
    ).toBe("@import './a.css';\n");
  },
);

test.each(FORMATTER_LOADER_LIST.map(({ load, name }) => [name, load]))(
  "rejects invalid code with %s",
  async (_, load) => {
    const formatter = await load();
    await expect(
      formatter("export default [", "/root/path/main.ts", {}),
    ).rejects.toThrow(/expected/i);
  },
);
