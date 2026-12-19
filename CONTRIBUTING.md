# Contributing

This document describes how to set up, test and release this project, along with the structure and conventions that keep its code simple, readable and scalable.

## Setup

- `nvm install`
- `npm install`
- Install the Oxc extension in your editor to format and fix files on save: the recommended extensions in VS Code, or [Oxc](https://zed.dev/extensions/oxc) in Zed

`npm run dev` then serves the demo on `http://localhost:5173`. It updates the page on each change, and the plugin updates the module lists of `vite.config.ts` each time a file is added, removed or renamed in the folders they cover.

## Project structure

Each kind of export has its own folder, with one export per file, named after it: `lib/tools/moduleList.ts` exports the `moduleList` function.

The `constants/`, `tools/` and `types/` folders each have a module with the same name next to them, such as `lib/tools.ts` for `lib/tools/`, which exports everything from their files. Modules outside a folder import from it, such as `import { COMMENT } from "../constants.js"`. The plugin itself generates these modules, as set up in `vite.config.ts`, which loads it from `lib/main.ts`, each time Vite or Vitest runs, as with `npm run dev` or `npm test`, or with `npx vite-plugin-module-list`: commit them with the files they list, but do not edit them.

- `lib/`: the plugin, published as the package
  - `main.ts`: the entry point of the package, which exports the plugin as its default export, along with the types of `types.ts`
  - `cli.ts`: the `vite-plugin-module-list` command, which runs the plugin instances of a Vite configuration file
  - `constants/`: constants, one per file
  - `tools/`: functions, one per file, with their tests next to them
  - `types/`: types, one per file
- `src/`: the demo, built with Vite and published on GitHub Pages, whose folders the module lists of `vite.config.ts` cover with different modes of the plugin
  - `main.tsx`: the entry point, loaded by `index.html`, which links to the pages listed in `pages.ts`
  - `pages/`: pages, listed with dynamic imports in `pages.ts`, and with their style sheets in `pages.css`. `A.test.tsx` shows that test files are left out of the list
  - `icons/`: components, listed in `icons.ts`
  - `types/`: types, listed in `types.ts`
  - `public/`: files copied as they are into the built demo
- `doc/`: the API documentation, generated from the TSDoc comments of `lib/` by `npm run build:doc`

`npm run build:lib` builds the package into `dist/`, as `npm install` does, without checking its types: an ES module build, along with a CommonJS build in `dist/cjs/`, whose files end with `.cjs`. `npm run lint` checks the types, with `tsconfig.json` and with the `tsconfig.package.json` of the build, which keeps `.ts` import extensions out of `lib/`. `npm run build:app` builds the demo into `public/`. Neither folder is committed.

To add another kind of export, such as hooks, create its folder and add a `moduleList` entry for it in `vite.config.ts`, with `type: true` in its `mode` for types. Export it from `lib/main.ts` if it belongs to the package.

Relative imports of `lib/` keep their `.js` extension, as Oxlint requires, since TypeScript leaves import paths as they are when it builds `dist/`.

## Naming conventions

Variables, functions and types are named with whole words, such as `request` and `response` rather than `req` and `res`, apart from `props` and `id`. Oxlint also rejects names shorter than three characters, except a few such as `i` and `x`.

The parts of a name come in this order:

1. Action, for functions
2. Entity
3. Property of the entity (optional)
4. Collection suffix: none for a single value, `List` for an array, `Map` for a record

Examples:

- `formatUserName`: `format` (action) + `User` (entity) + `Name` (property)
- `USER_ROLE_LIST`: `USER` (entity) + `ROLE` (property) + `LIST` (suffix)

The entity is always in singular, so that searching for it finds every related name, even for collections: `userList`, not `users`. The collection suffix applies to everything that holds or returns an array or a record (`Record<string, …>`): variables, constants, functions and types.

### Files

- A module is named exactly like what it exports, case included: `moduleList.ts`, `ModuleListOptions.ts`, `FORMATTER_LOADER_LIST.ts`.
- A test file adds `.test` before the extension of the module it tests: `generateModuleList.test.ts`.
- Other files and folders, such as entry points and scripts, are in lowercase, with words separated by dashes: `main.ts`, `cli.ts`.

### Functions

Function names are in camelCase, and usually start with a verb followed by what they act on: `readModuleList`, `formatModuleList`. A function that converts a value into another is named after the value it returns, followed by `From` and the value it takes: `identifierFromFilePath`.

### Constants

Constant names are in uppercase snake case: `COMMENT`, `FORMATTER_LOADER_LIST`.

### Types

Type names are in PascalCase, and start with the entity they relate to, followed by parts from the most general to the most specific: `Mode`, `ModeTs`, `ModuleListOptions`.

### NPM scripts

NPM scripts are named after what they do, followed by their target and variant when they have one, separated by colons: `build:lib`, `build:doc:save`, `lint:fix`. Those that run one kind of tests are named `test:<kind>`, such as `test:unit` and its `test:unit:coverage` variant. `npm test` runs them with `npm run`, along with `lint` and `format`, rather than repeating their commands.

## Tests

The "Checks" workflow runs `npm test` (lint, format check and unit tests with coverage) when a pull request is opened, on every push to it, and in the merge queue of `main`, on the pull request combined with `main` and the pull requests queued before it (see [Repository setup](#repository-setup)). A new push cancels the run still in progress for the same pull request. When the pull request only changes Markdown files, `doc/`, `.vscode/`, `.zed/`, workflows other than its own, or `typedoc.config.cjs` (listed in `.github/actions/changes/action.yml`), it passes at once without testing. To run it again, use "Re-run all jobs" on its run or in the pull request's Checks tab.

### Unit tests

Unit tests run with [Vitest](https://vitest.dev), set up in the `test` section of `vite.config.ts`. They share the plugins and the module resolution of the demo, run from the root of the repository (`--root=./`), and leave out `src/`, whose files only serve as examples for the demo:

- `npm run test:unit` runs them once.
- `npm run dev:test` runs them on each change. It updates their snapshots, as the Vitest extension recommended for VS Code also does: review snapshot changes before committing them.

A test file sits next to the module it tests, such as `lib/tools/generateModuleList.test.ts`. Tests are declared with `test` at the root of the file: `describe` and `it` are not used, since the file already groups its tests, and each test name reads as a statement on its own, such as `test("generates a dynamic module list for TypeScript", …)`.

> [!IMPORTANT]
> Unit tests run in Node and never simulate a browser: no `jsdom` or `happy-dom` environment, neither in the configuration nor through a `// @vitest-environment` comment. In test files, Oxlint rejects any environment comment, along with imports of `jsdom`, `happy-dom` and similar packages. A simulated DOM is incomplete and differs from real browsers. Keep the logic that does not need a browser in tools, where unit tests can cover it.

### Coverage

`npm run test:unit:coverage` measures the line, function, branch and statement coverage of `lib/`, and fails when one falls below its threshold in `vite.config.ts`. When coverage improves, it raises those thresholds: commit them with your change. The goal is 80%. When a change has to lower coverage, lower the thresholds in the same pull request.

## Demo

The demo of `src/` is published on GitHub Pages at `https://nevoland.github.io/vite-plugin-module-list/` on every push to `main`, or by running the "Publish demo" workflow manually. Each pull request run of the "Preview demo" workflow carries the built demo as an artifact: the run summary gives its download link and the command to serve it locally. In the merge queue, it only checks that the demo builds. It builds nothing for the pull requests that "Checks" does not test (see [Tests](#tests)).

## Automatic release

Each pull request merged into `main`, or into a maintenance branch such as `1.x` or `1.2.x`, publishes a new version of the package with [Release from pull request](https://github.com/nevoland/action-release-from-pull-request):

- The pull request title, such as `feat: Add a feature`, sets the version bump: `feat` releases a minor version, `fix` and `perf` a patch version, and `!` after the type (`feat!:`) a major version. Other types, such as `docs` or `chore`, release nothing.
- The `# Release notes` section of the pull request description becomes the notes of the GitHub release, on the `vX.Y.Z` tag of the version. Writing `BREAKING CHANGE` in it releases a major version.
- The "Check release" workflow checks the title and release notes of each pull request, and shows in its summary whether merging releases a major, minor or patch version. In the merge queue, it passes without checking them again. The "Publish release" workflow releases on each push: it builds and publishes the package, and runs no tests, since the merge queue of `main`, or the up-to-date requirement of maintenance branches, tested each commit as it lands (see [Repository setup](#repository-setup)).
- Each release bumps the highest `vX.Y.Z` tag reachable from its commit. Once `npm run setup:github` has run, only admins and the `nevoland` app can create, move or delete `v*` tags, so "Publish release" creates them with the app's token.

The [package.json](./package.json) stays at version `0.0.0` and flagged `private`. The workflow sets the version and removes the `private` flag at release time only, so the package is never mistakenly published by hand. Releases need a one-time setup: see [Repository setup](#repository-setup).

To fix an older version, have an admin create a maintenance branch from its tag (`git switch --create 2.x v2.6.1`, then push it), and open pull requests against it: the `maintenance` and `reviews` rulesets cover `X.x` and `X.Y.x` branches, which only admins can create or delete. A pull request into such a branch merges only when it is up to date with it: use "Update branch" when it falls behind. Its versions are published with the `release-2.x` dist-tag, so `latest` keeps pointing to the newest version. To release from other branches, such as prerelease ones, add them to both release workflows and to `maintenance.json` and `reviews.json` in `.github/rulesets`, then run `npm run setup:github` again.

## Dependencies

Dependabot looks every week for versions released at least 3 days earlier (its default), and opens pull requests: for npm, one with every minor and patch update and one per major update; for GitHub Actions, one with every update. Security updates skip the wait. The "Update Node" workflow checks every day for a newer Node long-term support release, and opens a pull request that moves `.nvmrc` to it, along with `@types/node` when the major changes. Their titles release nothing, and they join the merge queue on their own once the required checks pass, without the approval that other pull requests need.

- To skip an update, close its pull request: Dependabot skips that version, and "Update Node" waits for the next release. Closing a grouped pull request skips nothing: comment `@dependabot ignore <dependency>` on it instead, optionally followed by `major version`, `minor version` or `patch version`.
- To take an update over, push to its pull request: it still merges on its own once the checks pass, without approval.
- To retry an update, use "Re-run failed jobs" on its failed run, or comment `@dependabot recreate` on a Dependabot pull request.

Nobody gets notified when the checks of an automated pull request fail, since a bot started them: look at the open pull requests now and then, as Dependabot also pauses itself when its pull requests stay untouched for 90 days. The actions that only "Publish demo" uses are not tried before their update merges: if one breaks, "Publish demo" fails on `main` and the previous demo stays online.

Nothing merges on its own until the `nevoland` GitHub App exists (see [Repository setup](#repository-setup)) and `npm run setup:github` has run. The `nevoland` app can write code and workflow files in every repository it is installed on, and, in those whose rulesets let it bypass them, merge without approval and create, move or delete `v*` tags. Every repository's workflows in the `nevoland` organization can read the app's private key, so anyone who can push a workflow to one of them can do the same.

## Repository setup

Run `npm run setup:github`, as a repository admin, once and after each change to the JSON files of `.github`. It runs [setup-github](https://github.com/nevoland/setup-github), which makes the repository match them: it prints each change, skips what already matches, and deletes the rulesets that have no file in `.github/rulesets`, including those added on github.com. It uses the token of the [GitHub CLI](https://cli.github.com), unless `GH_TOKEN` or `GITHUB_TOKEN` is set (see [Access](https://github.com/nevoland/setup-github#access)).

`.github/rulesets` holds four rulesets, which admins can bypass. The `main` ruleset covers the default branch, the `maintenance` ruleset the maintenance branches, and the `reviews` ruleset both. `main` and `maintenance` require the "Lint and unit tests", "Artifact" and "Title and release notes" checks from GitHub Actions only: their `integration_id`, 15368, is the identifier of the GitHub Actions app, so change it if a check moves to another service. They also block force pushes, and let only admins create or delete these branches. Since "Publish release" runs no tests, they make sure that each commit was tested as it lands (see [Automatic release](#automatic-release)):

- `main` requires a merge queue. "Merge when ready" adds an approved pull request to it, and the queue squash merges it once the required checks pass on the pull request combined with `main` and the pull requests queued before it, up to five at a time. The workflows behind these checks also run on `merge_group` events for this, and a check that reports nothing within 60 minutes counts as failed. GitHub offers merge queues to public repositories owned by an organization, such as this one.
- `maintenance` requires pull requests to be up to date with their branch instead, since GitHub refuses a merge queue in a ruleset whose branch names have wildcards.

The `reviews` ruleset requires a pull request, squash merged once one reviewer approves it and its conversations are resolved. It exempts the `nevoland` GitHub App so that the updates the app merges skip the approval (see [Dependencies](#dependencies)): with an `always` bypass, auto-merge would still wait for the approval, and the checks stay in `main` and `maintenance` since an exemption covers a whole ruleset. The `tags` ruleset lets only admins and the app create, move or delete `v*` tags, which "Publish release" creates with the app's token (see [Automatic release](#automatic-release)): the app bypasses it with `always` rather than `exempt`, so that each bypass leaves an audit entry. The `reviews` and `tags` rulesets name the app by its slug (`"actor_slug": "{owner}"`) rather than by its identifier, which differs per owner.

`.github/repository-settings.json` sets squash merges only, merged branches deleted, auto-merge, GitHub Pages, Dependabot security updates and a read-only default workflow token (declare `permissions:` in new workflows). The `nevoland` GitHub App comes from `setup-github --bots`, run in the repository that keeps the bot files of the `nevoland` organization (see [Bots](https://github.com/nevoland/setup-github#bots)): until it exists, `npm run setup:github` stops, since the `reviews` and `tags` rulesets name it.

To enable [releases](#automatic-release), once:

- Add the `PACKAGE_REGISTRY` [repository variable](README.md#repository-variables) to `.github/repository-settings.json`, then run `npm run setup:github`.
- Either [add this repository's `release-publish.yml` workflow as a trusted publisher](https://docs.npmjs.com/trusted-publishers) of the `vite-plugin-module-list` package on npm, or set the `NPM_TOKEN` repository secret to an npm automation token.
