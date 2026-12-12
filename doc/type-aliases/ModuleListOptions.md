[**vite-plugin-module-list**](../README.md)

***

[vite-plugin-module-list](../README.md) / ModuleListOptions

# Type Alias: ModuleListOptions

> **ModuleListOptions** = `object`

Defined in: [types/ModuleListOptions.ts:7](https://github.com/davidbonnet/vite-plugin-module-list/blob/11bfcc007bf25b7fd7d03c12912aa53a3dda2023/lib/types/ModuleListOptions.ts#L7)

Plugin options.

## Properties

### exclude?

> `optional` **exclude**: `RegExp`

Defined in: [types/ModuleListOptions.ts:37](https://github.com/davidbonnet/vite-plugin-module-list/blob/11bfcc007bf25b7fd7d03c12912aa53a3dda2023/lib/types/ModuleListOptions.ts#L37)

Regular expression that matches file names to exclude. Files that match the `include` regular expression but match the `exclude` regular expression will be excluded.

#### Default Value

`/\.(?:tests?|spec)\.[^.]+$/`

***

### format()?

> `optional` **format**: (`moduleList`, `outputPath`) => `Promise`\<`string`\>

Defined in: [types/ModuleListOptions.ts:58](https://github.com/davidbonnet/vite-plugin-module-list/blob/11bfcc007bf25b7fd7d03c12912aa53a3dda2023/lib/types/ModuleListOptions.ts#L58)

Custom formatter of the written module, used instead of oxfmt or Prettier. When set, `formatOptions` is ignored.

#### Parameters

##### moduleList

`string`

Generated module list.

##### outputPath

`string`

Path of the written module.

#### Returns

`Promise`\<`string`\>

The formatted module list.

***

### formatOptions?

> `optional` **formatOptions**: [`FormatOptions`](FormatOptions.md) \| `false`

Defined in: [types/ModuleListOptions.ts:50](https://github.com/davidbonnet/vite-plugin-module-list/blob/11bfcc007bf25b7fd7d03c12912aa53a3dda2023/lib/types/ModuleListOptions.ts#L50)

Options of the formatter used to format the written module: oxfmt if it is installed, otherwise Prettier.
If neither is installed, or if explicitly set to `false`, the code is not formatted.

#### See

[FormatOptions](FormatOptions.md) for the list of options.

***

### include?

> `optional` **include**: `RegExp`

Defined in: [types/ModuleListOptions.ts:31](https://github.com/davidbonnet/vite-plugin-module-list/blob/11bfcc007bf25b7fd7d03c12912aa53a3dda2023/lib/types/ModuleListOptions.ts#L31)

Regular expression that matches file names to include. Files that do not match will be excluded.

#### Default Value

`/(?:)/`

***

### includeExtensions?

> `optional` **includeExtensions**: `string`[]

Defined in: [types/ModuleListOptions.ts:25](https://github.com/davidbonnet/vite-plugin-module-list/blob/11bfcc007bf25b7fd7d03c12912aa53a3dda2023/lib/types/ModuleListOptions.ts#L25)

Module file name extensions to include. Files with other extensions are ignored.

#### Default Value

`["js", "ts", "jsx", "tsx"]`

***

### mode?

> `optional` **mode**: [`Mode`](Mode.md) \| [`Mode`](Mode.md)\[`"language"`\]

Defined in: [types/ModuleListOptions.ts:13](https://github.com/davidbonnet/vite-plugin-module-list/blob/11bfcc007bf25b7fd7d03c12912aa53a3dda2023/lib/types/ModuleListOptions.ts#L13)

Specifies how the modules are listed and exported.

#### Default Value

```ts
"js"
```

***

### outputPath?

> `optional` **outputPath**: `string`

Defined in: [types/ModuleListOptions.ts:43](https://github.com/davidbonnet/vite-plugin-module-list/blob/11bfcc007bf25b7fd7d03c12912aa53a3dda2023/lib/types/ModuleListOptions.ts#L43)

Path to the module into wich the module list is written.

#### Default Value

`${rootPath}/main.ts`.

***

### recursive?

> `optional` **recursive**: `boolean`

Defined in: [types/ModuleListOptions.ts:70](https://github.com/davidbonnet/vite-plugin-module-list/blob/11bfcc007bf25b7fd7d03c12912aa53a3dda2023/lib/types/ModuleListOptions.ts#L70)

Whether to read the directory recursively or not.

#### Default Value

`false`

***

### rootPath?

> `optional` **rootPath**: `string`

Defined in: [types/ModuleListOptions.ts:19](https://github.com/davidbonnet/vite-plugin-module-list/blob/11bfcc007bf25b7fd7d03c12912aa53a3dda2023/lib/types/ModuleListOptions.ts#L19)

Path to the folder containing the modules to list.

#### Default Value

`"."`

***

### watch?

> `optional` **watch**: `boolean`

Defined in: [types/ModuleListOptions.ts:64](https://github.com/davidbonnet/vite-plugin-module-list/blob/11bfcc007bf25b7fd7d03c12912aa53a3dda2023/lib/types/ModuleListOptions.ts#L64)

Whether it should watch for changes or not.

#### Default Value

`true`
