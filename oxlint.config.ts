import { defineConfig } from "oxlint";

export default defineConfig({
  categories: {
    correctness: "error",
  },
  env: {
    browser: true,
    node: true,
  },
  overrides: [
    {
      files: ["**/*.test.ts", "**/*.test.tsx"],
      plugins: ["vitest"],
      rules: {
        // Unit tests never simulate a browser (see CONTRIBUTING.md): reject
        // DOM simulation packages and test environment comments.
        "no-restricted-imports": [
          "error",
          {
            patterns: [
              {
                group: [
                  "@happy-dom/**",
                  "global-jsdom",
                  "global-jsdom/**",
                  "happy-dom",
                  "happy-dom/**",
                  "jsdom",
                  "jsdom/**",
                  "jsdom-global",
                  "jsdom-global/**",
                  "linkedom",
                  "linkedom/**",
                ],
                message:
                  "Unit tests run in Node and never simulate a browser: see CONTRIBUTING.md.",
              },
            ],
          },
        ],
        "no-warning-comments": [
          "error",
          {
            location: "anywhere",
            terms: ["@jest-environment", "@vitest-environment"],
          },
        ],
        "vitest/no-commented-out-tests": "error",
        "vitest/no-identical-title": "error",
        "vitest/no-import-node-test": "error",
      },
    },
    {
      files: ["lib/cli.ts"],
      rules: {
        "no-console": "off",
      },
    },
    {
      files: ["src/**/*.ts", "src/**/*.tsx"],
      rules: {
        "id-length": "off",
        "import/extensions": "off",
        "sort-keys": "off",
        "unicorn/no-empty-file": "off",
      },
    },
  ],
  plugins: ["typescript", "unicorn", "oxc", "import", "react"],
  rules: {
    "arrow-body-style": ["error", "as-needed"],
    curly: "error",
    "default-case": "error",
    eqeqeq: ["error", "always", { null: "never" }],
    "func-names": ["error", "always"],
    "id-length": [
      "error",
      {
        exceptions: [
          "_",
          "a",
          "b",
          "fs",
          "i",
          "id",
          "io",
          "j",
          "on",
          "to",
          "x",
          "y",
        ],
        min: 3,
        properties: "never",
      },
    ],
    "import/extensions": ["error", "always", { ignorePackages: true }],
    "import/no-duplicates": "error",
    "no-console": ["error", { allow: ["warn", "error"] }],
    "no-irregular-whitespace": [
      "error",
      { skipStrings: true, skipTemplates: true },
    ],
    "no-param-reassign": "error",
    "no-sequences": "error",
    // Same convention as TypeScript's `noUnusedParameters`.
    "no-unused-vars": ["error", { argsIgnorePattern: "^_" }],
    "no-var": "error",
    "object-shorthand": ["error", "properties"],
    "prefer-arrow-callback": ["error", { allowNamedFunctions: true }],
    "prefer-const": "error",
    "react/jsx-boolean-value": "error",
    "react/jsx-curly-brace-presence": [
      "error",
      { children: "ignore", props: "never" },
    ],
    "react/jsx-key": "off",
    "react/use-memo": "off",
    "react-hooks/exhaustive-deps": "off",
    "sort-imports": [
      "error",
      {
        allowSeparatedGroups: true,
        ignoreCase: false,
        ignoreDeclarationSort: true,
        ignoreMemberSort: false,
        memberSyntaxSortOrder: ["none", "all", "multiple", "single"],
      },
    ],
    "sort-keys": [
      "error",
      "asc",
      { caseSensitive: false, minKeys: 2, natural: true },
    ],
  },
});
