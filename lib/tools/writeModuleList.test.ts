import { execFile } from "node:child_process";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { promisify } from "node:util";

import { expect, test } from "vitest";

import { writeModuleList } from "./writeModuleList.js";

// Vitest resolves the specifiers like Vite, so a plain Node process loads the written module list
test("writes URL specifiers that Node resolves to the listed files", async () => {
  const folderPath = await mkdtemp(join(tmpdir(), "vite-plugin-module-list-"));
  try {
    const filePathList = [
      "%5Bspecial%5D/GET.js",
      "100%/GET.js",
      "[special]/GET.js",
      "a#b/GET.js",
    ];
    await writeFile(join(folderPath, "package.json"), '{ "type": "module" }');
    await Promise.all(
      filePathList.map(async (filePath) => {
        const path = join(folderPath, "routes", filePath);
        await mkdir(dirname(path), { recursive: true });
        await writeFile(path, `export default ${JSON.stringify(filePath)};\n`);
      }),
    );
    await writeModuleList(
      join(folderPath, "routes"),
      ["js"],
      /(?:)/,
      /\.(?:tests?|spec)\.[^.]+$/,
      join(folderPath, "routes.js"),
      false,
      { dynamic: true, extension: true, language: "js", url: true },
      true,
    );
    await writeFile(
      join(folderPath, "main.js"),
      `import moduleList from "./routes.js";

const entryList = await Promise.all(
  moduleList.map(async ({ path, module }) => [path, (await module()).default]),
);
console.log(JSON.stringify(entryList));
`,
    );
    const { stdout } = await promisify(execFile)(process.execPath, [
      join(folderPath, "main.js"),
    ]);
    expect(new Map(JSON.parse(stdout))).toEqual(
      new Map(filePathList.map((filePath) => [`routes/${filePath}`, filePath])),
    );
  } finally {
    await rm(folderPath, { force: true, recursive: true });
  }
});
