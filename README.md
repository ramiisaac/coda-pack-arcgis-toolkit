# ArcGIS Toolkit

ArcGIS Toolkit is the comprehensive Coda pack in this family -- an enterprise-style integration with ArcGIS REST Services that covers service discovery, feature attribute and geometry sync, parcel lookups, statistical analysis (averages, ranges, time fields, value counts), spatial queries, and incremental feature ingestion.

## Overview

- Purpose: Provide a broad, multi-service ArcGIS surface in Coda for analytics, parcel research, and large-scale feature ingestion.
- Inputs: ArcGIS REST service URLs, layer URLs and names, parcel identifiers (APN, address, owner), latitude/longitude pairs, GeoJSON-like geometries, SQL `WHERE` clauses, and statistical field names.
- Outputs: Service catalogs, feature layer/field/feature rows in sync tables, parcel objects, statistical summaries, range bins, time-series buckets, and spatial query results.
- Audience: Coda makers running heavier GIS workflows -- analysts, planners, and operations teams who outgrow the basic `coda-pack-arcgis` pack.

## Requirements

- A Coda account with permission to install Packs.
- Reachable ArcGIS REST service URLs under the `arcgis.com` domain (declared via `pack.addNetworkDomain('arcgis.com')`).
- Familiarity with ArcGIS feature service URLs (`/FeatureServer/<id>`, `/MapServer/<id>`), SQL `WHERE` syntax, and ArcGIS spatial relationships (`esriSpatialRelIntersects`, etc.).
- For parcel formulas: a target service that exposes APN, address, and owner fields under recognizable names.

## Installation

1. Install the **ArcGIS Toolkit** pack into your Coda doc from the Pack Gallery or by uploading from this repository's build (`pnpm build`).
2. No account connection prompt appears -- the pack does not configure user authentication.
3. Add any of the sync tables (`AllGisServices`, `GisRestServicesDirectory`, `GisFeatureLayers`, `GisFeatureLayerFields`, `GisFeatureLayerFeatures`, `GisFeatureLayerFeatureAttributes`, `GisFeatureLayerFeatureGeometry`, `GisRestServicesAggregator`, `ListAllArcGISServices`) and provide the relevant URL.
4. Call any formula directly in a column or canvas formula.

## Authentication

No authentication required. The pack registers only the `arcgis.com` network domain and does not call `setUserAuthentication` or `setSystemAuthentication`. Private ArcGIS services are not supported out of the box; to use them, fork the pack and add a token-based auth flow.

## Formulas

| Name | Type | Description | Inputs | Returns |
| --- | --- | --- | --- | --- |
| `AnalyzeRanges` | Formula | Buckets a numeric field into N equal ranges and counts records per bucket. | `tableName`, `valueField`, `numberOfRanges`, optional `whereClause` | Array of range bucket objects |
| `AnalyzeTimeField` | Formula | Analyzes the distribution of a date/time field on a feature layer. | `tableName`, `timeFieldName`, optional `whereClause` | Time analysis object |
| `CalculateAverage` | Formula | Returns the average of a numeric field on a service. | `serviceName`, `fieldName` | Number |
| `CalculateStats` | Formula | Computes count/sum/avg/min/max for a field, optionally grouped. | `tableName`, `fieldToCalculate`, optional `whereClause`, optional `groupByField` | Stats object |
| `CountFieldValues` | Formula | Counts occurrences of unique values in a field. | `tableName`, `fieldName` | Array of `{ value, count }` |
| `AvailableServices` | Formula | Lists available services from an ArcGIS server. | `baseUrl` | Array of service descriptors |
| `GetFeatureLayers` | Formula | Retrieves all feature layers from an ArcGIS REST service. | service inputs | Array of layer descriptors |
| `GetFieldValues` | Formula | Returns all unique values for a specified field. | `fieldName` (with service context) | Array of values |
| `GetRecordCount` | Formula | Returns the record count for a feature layer, optionally filtered. | `layerUrl`, optional `whereClause` | Number |
| `InspectService` | Formula | Inspects an ArcGIS service and returns its details. | `serviceName` | Service info object |
| `ListFeatureLayers` | Formula | Lists feature layers in an ArcGIS service. | `serviceName` | Array of layer objects |
| `FindNearest` | Formula | Finds the nearest parcel to a given coordinate. | `latitude`, `longitude` | Parcel object |
| `QueryFeatures` | Formula | Queries features with field selection, `WHERE`, and a max-record cap. | `serviceName`, `fields`, `where`, `maxRecords` | Array of feature objects |
| `SpatialQuery` | Formula | Performs a spatial query (intersects/within/etc.) against a feature layer. | `layerUrl`, `geometry`, `spatialRel`, `distance`, `units` | Array of feature objects |
| `GetParcels` | Formula | Retrieves multiple parcels matching a search query. | `searchQuery` | Array of parcel objects |
| `LookupParcelByAddress` | Formula | Looks up a parcel by street address. | `address` | Parcel object |
| `LookupParcelByAPN` | Formula | Looks up a parcel by APN. | `apn` | Parcel object |
| `LookupParcelByOwner` | Formula | Looks up parcels matching an owner name. | `ownerName` | Array of parcel objects |
| `GetServiceFeatures` | Formula | Retrieves features from a service layer with optional filtering. | `layerUrl`, optional `whereClause`, optional `outFields` | Array of feature objects |
| `IncrementalServiceFeatures` | Formula | Retrieves features from a service incrementally (chunked). | `serviceName`, `layerName`, ... | Array of feature objects |

## Tables

### `AllGisServices`

Lists every service exposed by an ArcGIS REST endpoint. Inputs: `url` (REST endpoint). One row per service. Sync model: full re-fetch per run.

### `GisRestServicesDirectory`

Sync of services discovered under an ArcGIS REST Services Directory base URL. Full re-fetch per run.

### `GisRestServicesAggregator`

Aggregates service metadata across an ArcGIS REST directory into a single normalized table. Inputs: `baseUrl`. Full re-fetch per run.

### `ListAllArcGISServices`

Equivalent table-form companion to the `ListAllArcGISServices`-style discovery formulas; lists all services under a base URL. Full re-fetch per run.

### `GisFeatureLayers`

Lists every feature layer under a given ArcGIS REST service. Full re-fetch per run.

### `GisFeatureLayerFields`

Lists every field on a single feature layer (name, type, alias). Full re-fetch per run.

### `GisFeatureLayerFeatures`

Pulls all features from a feature layer. Inputs: `layerUrl`, optional `whereClause`. Full re-fetch per run, bounded by the service's `maxRecordCount`.

### `GisFeatureLayerFeatureAttributes`

Sync of just the attribute portion of features from a layer (no geometry). Useful for tabular analysis. Full re-fetch per run.

### `GisFeatureLayerFeatureGeometry`

Sync of just the geometry portion of features (paired by feature id with the attributes table). Full re-fetch per run.

## Example usage

### Statistical profile of a feature layer

1. Add the **GisRestServicesAggregator** sync table and point it at your ArcGIS REST directory's base URL to enumerate services.
2. Pick a service name and call `ListFeatureLayers("MyService")` to see its layers.
3. Use `GetRecordCount("https://.../FeatureServer/0", "STATUS = 'ACTIVE'")` to size the active subset.
4. Call `CalculateStats("MyService.0", "ASSESSED_VALUE", "STATUS = 'ACTIVE'", "ZONING")` to get count/sum/avg/min/max grouped by zoning code.
5. Visualize the distribution with `AnalyzeRanges("MyService.0", "ASSESSED_VALUE", 10)` for a 10-bucket histogram.
6. To bring the underlying rows into Coda, add the **GisFeatureLayerFeatures** sync table on the same `layerUrl`.

## Limitations

- No authentication: private/secured ArcGIS services are not supported without forking the pack.
- The pack mixes service-name-based and URL-based formulas; consult each formula's parameter description before calling, and use `InspectService` / `ListFeatureLayers` to get the exact identifiers.
- `GisFeatureLayerFeatures` and the attribute/geometry split tables are bounded by each service's `maxRecordCount`. Use `IncrementalServiceFeatures` when you need to chunk through larger layers.
- Spatial queries require a valid ArcGIS-shaped geometry JSON; passing arbitrary GeoJSON without conversion will fail.
- Field-statistics formulas assume the target fields are numeric / date as appropriate; mismatches surface as ArcGIS errors.

## Troubleshooting

| Problem | Likely cause | Resolution |
| --- | --- | --- |
| `QueryFeatures` errors with "service not found" | `serviceName` doesn't resolve to a known service | Use `AvailableServices(baseUrl)` or the **AllGisServices** sync to find the exact name |
| `SpatialQuery` returns 400 from ArcGIS | `geometry` JSON is malformed or `spatialRel` is unsupported | Check ArcGIS REST docs for the layer's supported `spatialRel` values; pass valid ArcGIS geometry JSON |
| `LookupParcelBy*` returns nothing | Target service uses different field names for APN/address/owner | Call `InspectService` and adjust the underlying service or use `QueryFeatures` directly |
| Sync table truncates results | Hit the layer's `maxRecordCount` | Add a `whereClause` to narrow the result, or use `IncrementalServiceFeatures` |
| `CalculateStats` / `AnalyzeRanges` errors | Field is non-numeric, doesn't exist, or the `WHERE` clause is invalid | Verify the field via **GisFeatureLayerFields**; test the `WHERE` clause in `QueryFeatures` first |
| `AnalyzeTimeField` returns empty buckets | Field is not a date/time type or all rows are null for that field | Confirm the field type with **GisFeatureLayerFields** |

## Development notes

- Entry point: `src/pack.ts`.
- Validate: `pnpm coda:validate`.
- Build: `pnpm coda:build` (or `pnpm build`, which cleans `dist/` first).
- Watch: `pnpm build:watch`.
- Upload: `pnpm coda:upload`; release with `pnpm coda:release`; beta uploads via `pnpm upload:beta`.
- Tests: `pnpm test` (Mocha).
- Lint / typecheck / format: `pnpm lint`, `pnpm typecheck`, `pnpm format`.
- Inspector tooling (under `inspector/`): `pnpm inspector`, `pnpm scrape`, `pnpm generate:types`, `pnpm build:inspector`.
- Markdown lint: `pnpm markdownlint` (or `pnpm lint:all`).

## Repository

- Source: https://github.com/ramiisaac/coda-pack-arcgis-toolkit
- Issue tracking: https://github.com/ramiisaac/coda-pack-arcgis-toolkit/issues

## License

MIT -- see [LICENSE](LICENSE).

## Author

Rami Isaac <raisaac@icloud.com> -- https://github.com/ramiisaac
