# @ramiisaac/inspector

Command-line tool and TypeScript library for inspecting ArcGIS REST services. Used as the introspection backbone for the `coda-pack-arcgis-toolkit` Coda Pack and usable standalone for ArcGIS endpoint discovery, service scraping, and TypeScript type generation.

This is not a Coda Pack. It is a supporting CLI and library that lives inside the `coda-pack-arcgis-toolkit` repository because the parent pack depends on its modules at test time and its CLI at code-generation time.

## Status

Maintained alongside `coda-pack-arcgis-toolkit`. Public interface changes are driven by what the parent pack needs.

## Requirements

- Node.js `>=22`
- `pnpm@9.12.3`
- Network access to any ArcGIS REST Services endpoints you intend to scrape or inspect
- A valid ArcGIS token only when inspecting protected services (the tool works anonymously for public ones)

## Install

From within the `inspector/` directory:

```
pnpm install
pnpm run build
```

The parent `coda-pack-arcgis-toolkit` repository installs this package as a local file dependency (`"inspector": "file:./inspector"`) and exposes the CLI through its own scripts (`pnpm run inspector`, `pnpm run scrape`, `pnpm run generate:types`).

## Usage

### Interactive CLI

```
pnpm start
```

Starts the interactive prompt (`commander` + `inquirer`) with the following actions:

- `discover` -- probe a base URL or folder for reachable ArcGIS REST service endpoints
- `scrape` -- fetch and cache metadata for one or more services
- `generate` -- emit TypeScript types from cached service metadata
- `exit`

### Non-interactive commands

```
pnpm exec arcgis-inspector discover --url https://example.com/arcgis/rest/services
pnpm exec arcgis-inspector scrape --endpoint <endpoint-name> --output ./out
pnpm exec arcgis-inspector generate --input ./out --output ./types
```

Flags for each subcommand:

| Flag          | Description                                      | Default        |
| ------------- | ------------------------------------------------ | -------------- |
| `--url`       | Base URL of an ArcGIS REST Services root         | from config    |
| `--endpoint`  | Named endpoint from `inspector.config.yml`       | (required)     |
| `--concurrent`| Max concurrent HTTP requests during scrape       | `5`            |
| `--timeout`   | Per-request timeout in milliseconds              | `30000`        |
| `--output`    | Output directory for scraped JSON or generated TS| `./out`        |

### Configuration

Copy `inspector.config.example.yml` to `inspector.config.yml` and edit the endpoint definitions. The example file documents every supported option and is the source of truth for defaults.

## As a library

The parent pack imports directly from this package's `src/`:

```ts
import { EndpointManager } from "../../inspector/src/utils/endpoints";
import { AuthManager } from "../../inspector/src/utils/auth";
import { ErrorHandler, NetworkError } from "../../inspector/src/utils/errors";
import { request, handleResponse } from "../../inspector/src/utils/http";
import { generateTypes } from "../../inspector/src/commands/generate";
import { scrapeServices } from "../../inspector/src/commands/scrape";
```

Public modules intended for external use:

| Module                    | Purpose                                                |
| ------------------------- | ------------------------------------------------------ |
| `src/utils/auth`          | ArcGIS token and credential management                 |
| `src/utils/endpoints`     | Endpoint registration, lookup, and validation          |
| `src/utils/errors`        | `NetworkError`, `ErrorHandler`, and related error types|
| `src/utils/http`          | Typed request/response helpers built on `cross-fetch`  |
| `src/utils/discover`      | Service discovery (`EndpointDiscovery`)                |
| `src/utils/types`         | Shared types (`ServiceInfo` and related)               |
| `src/commands/generate`   | Programmatic TypeScript type generation                |
| `src/commands/scrape`     | Programmatic service scraping                          |

Internal implementation details may change without notice. Consumers should pin the exact version of the parent repository's local file dependency.

## Architecture

The tool is split into two halves:

- `src/cli.ts` -- the user-facing CLI wiring (`commander`, `inquirer`, `chalk`)
- `src/commands/*` and `src/utils/*` -- the library surface, intentionally free of CLI concerns

The CLI is a thin adapter over the library. Anything the CLI can do is also callable programmatically, and the parent Coda Pack exercises only the library surface.

## Scripts

| Script                | Purpose                                       |
| --------------------- | --------------------------------------------- |
| `pnpm run build`      | Compile TypeScript to `dist/`                 |
| `pnpm run build:watch`| Incremental compile on change                 |
| `pnpm run clean`      | Remove `dist/` and `coverage/`                |
| `pnpm run dev`        | Run the CLI from source via `ts-node`         |
| `pnpm start`          | Alias for `dev`                               |
| `pnpm test`           | Jest with coverage                            |
| `pnpm run test:watch` | Jest in watch mode                            |
| `pnpm run lint`       | ESLint (flat config)                          |
| `pnpm run lint:fix`   | ESLint with autofix                           |
| `pnpm run docs:build` | Generate API docs under `docs/api` via TypeDoc|
| `pnpm run docs:serve` | Serve generated docs locally                  |
| `pnpm run generate:types` | Run built CLI's `generate` subcommand     |
| `pnpm run scrape`     | Run built CLI's `scrape` subcommand           |
| `pnpm run release`    | Run the release script under `scripts/`       |

## Limitations

- Only ArcGIS REST Services endpoints are supported. ArcGIS Enterprise Portal administrative APIs are out of scope.
- Authentication is token-based. OAuth2 flows are not implemented in this tool; callers are expected to obtain tokens externally and hand them to `AuthManager`.
- Generated TypeScript types reflect the shape of the scraped service at the time of the scrape. Services that evolve their schema require re-scraping.
- No built-in rate limiting beyond the `--concurrent` and `--timeout` flags. Callers running against rate-limited services are responsible for spacing their requests.

## Repository

- Source: part of the `coda-pack-arcgis-toolkit` repository under `inspector/`
- Issues: <https://github.com/ramiisaac/coda-pack-arcgis-toolkit/issues>

## License

[MIT](../LICENSE). Copyright (c) 2026 Rami Isaac.

## Author

Rami Isaac <https://github.com/ramiisaac>

Last Edited: 2026-04-17