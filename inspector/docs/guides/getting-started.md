# Getting Started with Inspector

This guide will help you get up and running with Inspector, a powerful CLI tool for working with ArcGIS services.

## Prerequisites

- Node.js >= 16.0.0
- npm (the published binary on npm)
- Basic understanding of ArcGIS services

## Installation

```bash
npm install -g @ramiisaac/inspector
# or
yarn global add @ramiisaac/inspector
```

## Quick Start

1. Initialize a new configuration:

```bash
arcgis-inspector init
```

2. Start the interactive CLI:

```bash
arcgis-inspector interactive
```

3. Discover ArcGIS endpoints:

```bash
arcgis-inspector discover
```

## Basic Usage

### Discovering Endpoints

Inspector can automatically discover ArcGIS endpoints from cities and counties:

```bash
arcgis-inspector discover
```

The tool will:

- Search through known city and county GIS portals
- Validate discovered endpoints
- Save working endpoints to your configuration

### Scraping Services

To scrape services from a discovered endpoint:

```bash
arcgis-inspector scrape
```

You can specify options:

- `--concurrent`: Number of concurrent requests
- `--timeout`: Request timeout in milliseconds
- `--output`: Output directory for results

### Generating Types

Generate TypeScript types from scraped data:

```bash
arcgis-inspector generate
```

Options include:

- `--input`: Input JSON file
- `--output`: Output directory
- `--format`: Output format (ts/json)

## Configuration

Inspector uses a YAML configuration file (`inspector.config.yml`) to store:

- Default settings
- Discovered endpoints
- Authentication credentials

Example configuration:

```yaml
defaults:
  concurrent: 25
  timeout: 15000
  output: ./output

endpoints:
  cities:
    seattle:
      name: Seattle
      url: https://gismaps.seattle.gov/arcgis/rest/services
```

## Next Steps

- Read the [Configuration Guide](configuration.md) for detailed setup
- Learn about [Authentication](authentication.md)
- Explore [CLI Commands](cli-commands.md)
- Check out the [Examples](../examples/basic-usage.md)
