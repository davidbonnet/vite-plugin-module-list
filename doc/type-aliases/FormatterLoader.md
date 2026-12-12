[**vite-plugin-module-list**](../README.md)

***

[vite-plugin-module-list](../README.md) / FormatterLoader

# Type Alias: FormatterLoader

> **FormatterLoader** = `object`

Defined in: [types/FormatterLoader.ts:6](https://github.com/davidbonnet/vite-plugin-module-list/blob/675a8ec6cef4a7c6beb9f0c89e14d21ab3b9cd40/lib/types/FormatterLoader.ts#L6)

Loads a formatter provided by the package `name`.

## Properties

### load()

> **load**: () => `Promise`\<[`Formatter`](Formatter.md)\>

Defined in: [types/FormatterLoader.ts:10](https://github.com/davidbonnet/vite-plugin-module-list/blob/675a8ec6cef4a7c6beb9f0c89e14d21ab3b9cd40/lib/types/FormatterLoader.ts#L10)

Loads the formatter. Rejects with a module-not-found error if the package is not installed.

#### Returns

`Promise`\<[`Formatter`](Formatter.md)\>

***

### name

> **name**: `string`

Defined in: [types/FormatterLoader.ts:14](https://github.com/davidbonnet/vite-plugin-module-list/blob/675a8ec6cef4a7c6beb9f0c89e14d21ab3b9cd40/lib/types/FormatterLoader.ts#L14)

Name of the package that provides the formatter.
