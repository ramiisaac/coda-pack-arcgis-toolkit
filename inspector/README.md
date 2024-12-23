# @inspector

CLI utility for ArcGIS REST service inspection and TypeScript type generation.

## Install

```bash
git clone <repo> && cd inspector && yarn && yarn build
```

## Core Functions

- **Service Scraping**: Recursive traversal of ArcGIS REST endpoints
- **Type Generation**: JSON schema → TypeScript interfaces via quicktype
- **Config Management**: YAML-based endpoint registry

## Usage

### CLI

```bash
# Interactive Mode
yarn dev

# Direct Scraping
yarn scrape <url> -c <concurrent> -t <timeout> -o <outdir>
yarn scrape --endpoint counties:king_county --config custom.yml

# Type Generation
yarn generate:types <json-file> -o <outdir>
```

### Config Spec (`inspector.config.yml`)

```yaml
defaults:
  concurrent: number  # Default: 25
  timeout: number    # Default: 15000
  output: string     # Default: "./output"

endpoints:
  [category]:
    [endpoint_id]:
      name: string         # Display name
      url: string         # REST endpoint
      open_data?: string  # Open data portal URL
      data_portal?: string # Data portal URL
```

### API

```typescript
// Service Scraping
scrapeServices(url: string, options: ScrapeOptions): Promise<void>
interface ScrapeOptions {
  concurrent: string
  timeout: string
  output: string
}

// Type Generation
generateTypes(inputFile: string, options: GenerateOptions): Promise<void>
interface GenerateOptions {
  output: string
}

// Config Management
ConfigManager.getInstance(): ConfigManager
ConfigManager.loadConfig(path?: string): Promise<Config>
ConfigManager.getEndpoint(category: string, id: string): EndpointConfig
ConfigManager.listEndpoints(): EndpointInfo[]
```

## Implementation

### Directory Structure

```
src/
  commands/
    scrape.ts     # Service scraping logic
    generate.ts   # Type generation logic
  utils/
    progress.ts   # Progress tracking
    config.ts     # Config management
```

### Dependencies

- `commander`: CLI framework
- `inquirer@8.2.5`: Interactive prompts
- `quicktype-core`: JSON → TS conversion
- `p-limit`: Request concurrency
- `cross-fetch`: HTTP client
- `js-yaml`: Config parsing
- `ora@5.4.1`: Progress spinners
- `fs-extra`: File operations
- `chalk`: Terminal output

### Output

- **Services**: `output/services_tree_<hostname>_<timestamp>.json`
- **Types**: `output/arcgis.ts`

### Endpoints Registry

Currently supports:

- Counties: King, Snohomish, Pierce, Thurston, Kitsap, Washington
- Cities: Redmond, Everett, Kirkland, Seattle, Bellevue, Tacoma

## Development

```bash
yarn dev    # Run with ts-node
yarn build  # Compile TypeScript
yarn lint   # Run ESLint
```
