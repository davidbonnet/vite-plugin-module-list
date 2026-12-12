[**vite-plugin-module-list**](../README.md)

***

[vite-plugin-module-list](../README.md) / FormatOptions

# Type Alias: FormatOptions

> **FormatOptions** = `object`

Defined in: [types/FormatOptions.ts:9](https://github.com/davidbonnet/vite-plugin-module-list/blob/11bfcc007bf25b7fd7d03c12912aa53a3dda2023/lib/types/FormatOptions.ts#L9)

Options of the formatter used to format the written module: oxfmt if it is installed, otherwise Prettier.

The options listed here are supported by both formatters. Other options are passed as is to the formatter in use.

## See

 - [oxfmt options](https://oxc.rs/docs/guide/usage/formatter/config-file-reference)
 - [Prettier options](https://prettier.io/docs/options)

## Indexable

\[`option`: `string`\]: `unknown`

Any other option supported by the formatter in use.

## Properties

### arrowParens?

> `optional` **arrowParens**: `"always"` \| `"avoid"`

Defined in: [types/FormatOptions.ts:13](https://github.com/davidbonnet/vite-plugin-module-list/blob/11bfcc007bf25b7fd7d03c12912aa53a3dda2023/lib/types/FormatOptions.ts#L13)

Include parentheses around a sole arrow function parameter.

***

### bracketSameLine?

> `optional` **bracketSameLine**: `boolean`

Defined in: [types/FormatOptions.ts:17](https://github.com/davidbonnet/vite-plugin-module-list/blob/11bfcc007bf25b7fd7d03c12912aa53a3dda2023/lib/types/FormatOptions.ts#L17)

Put the `>` of a multi-line element at the end of the last line instead of on the next line.

***

### bracketSpacing?

> `optional` **bracketSpacing**: `boolean`

Defined in: [types/FormatOptions.ts:21](https://github.com/davidbonnet/vite-plugin-module-list/blob/11bfcc007bf25b7fd7d03c12912aa53a3dda2023/lib/types/FormatOptions.ts#L21)

Print spaces between brackets in object literals.

***

### jsxSingleQuote?

> `optional` **jsxSingleQuote**: `boolean`

Defined in: [types/FormatOptions.ts:25](https://github.com/davidbonnet/vite-plugin-module-list/blob/11bfcc007bf25b7fd7d03c12912aa53a3dda2023/lib/types/FormatOptions.ts#L25)

Use single quotes instead of double quotes in JSX.

***

### printWidth?

> `optional` **printWidth**: `number`

Defined in: [types/FormatOptions.ts:29](https://github.com/davidbonnet/vite-plugin-module-list/blob/11bfcc007bf25b7fd7d03c12912aa53a3dda2023/lib/types/FormatOptions.ts#L29)

Line length at which the formatter wraps lines.

***

### quoteProps?

> `optional` **quoteProps**: `"as-needed"` \| `"consistent"` \| `"preserve"`

Defined in: [types/FormatOptions.ts:33](https://github.com/davidbonnet/vite-plugin-module-list/blob/11bfcc007bf25b7fd7d03c12912aa53a3dda2023/lib/types/FormatOptions.ts#L33)

When to quote object property names.

***

### semi?

> `optional` **semi**: `boolean`

Defined in: [types/FormatOptions.ts:37](https://github.com/davidbonnet/vite-plugin-module-list/blob/11bfcc007bf25b7fd7d03c12912aa53a3dda2023/lib/types/FormatOptions.ts#L37)

Print semicolons at the ends of statements.

***

### singleQuote?

> `optional` **singleQuote**: `boolean`

Defined in: [types/FormatOptions.ts:41](https://github.com/davidbonnet/vite-plugin-module-list/blob/11bfcc007bf25b7fd7d03c12912aa53a3dda2023/lib/types/FormatOptions.ts#L41)

Use single quotes instead of double quotes.

***

### tabWidth?

> `optional` **tabWidth**: `number`

Defined in: [types/FormatOptions.ts:45](https://github.com/davidbonnet/vite-plugin-module-list/blob/11bfcc007bf25b7fd7d03c12912aa53a3dda2023/lib/types/FormatOptions.ts#L45)

Number of spaces per indentation level.

***

### trailingComma?

> `optional` **trailingComma**: `"all"` \| `"es5"` \| `"none"`

Defined in: [types/FormatOptions.ts:49](https://github.com/davidbonnet/vite-plugin-module-list/blob/11bfcc007bf25b7fd7d03c12912aa53a3dda2023/lib/types/FormatOptions.ts#L49)

Print trailing commas wherever possible in multi-line comma-separated syntactic structures.

***

### useTabs?

> `optional` **useTabs**: `boolean`

Defined in: [types/FormatOptions.ts:53](https://github.com/davidbonnet/vite-plugin-module-list/blob/11bfcc007bf25b7fd7d03c12912aa53a3dda2023/lib/types/FormatOptions.ts#L53)

Indent lines with tabs instead of spaces.
