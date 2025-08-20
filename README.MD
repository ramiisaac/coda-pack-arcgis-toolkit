# Coda ArcGIS Services Directory Pack III

A professional-grade Coda Pack for advanced integration with ArcGIS REST Services, featuring a comprehensive formula library, dynamic type generation, and a powerful service inspector tool. This pack is designed for GIS professionals, data analysts, and developers who require deep, flexible access to geospatial data directly within Coda.

## Features

- **Comprehensive Formula Library**: An extensive set of formulas for spatial, statistical, temporal, and query-based analysis of GIS data.
- **Dynamic Service Discovery**: Automatically discover and sync services, folders, and layers from any number of ArcGIS REST endpoints.
- **Full Data Hierarchy Sync**: Sync tables for every level of the ArcGIS service hierarchy, from directories down to individual feature attributes and geometry.
- **ArcGIS Inspector Tool**: A powerful command-line tool to scrape services and dynamically generate TypeScript types, ensuring your pack stays aligned with the source data schemas.
- **Rich Data Visualization**: Utilize custom cards for detailed, user-friendly views of complex data like property parcels, including tax, sales, and ownership history.
- **Advanced Performance Features**: Includes built-in support for API request caching, rate limiting, and robust error handling.
- **Centralized Provider Management**: Manage all your ArcGIS data sources from a single, static registry table.

## Setup

### Installation

1.  In your Coda document, click "Packs" in the left sidebar.
2.  Search for "ArcGIS Services Directory III" or install this pack directly.
3.  Click "Install". No authentication is required for public ArcGIS REST services.

### Network Domain Configuration

This pack is designed to work with multiple ArcGIS REST endpoints. For each unique host (e.g., `gis.kingcounty.gov`), you must add it to the pack's network domain list. The pack includes `arcgis.com` by default.

## Core Component: The ArcGIS Inspector

A key feature of this pack is the `inspector` tool, a command-line utility that:
1.  **Scrapes** live ArcGIS REST Service endpoints.
2.  **Analyzes** the JSON schemas of services, layers, and fields.
3.  **Generates** TypeScript types and schema definitions automatically.

This allows the pack to provide strong type safety and rich, accurate schemas for any connected ArcGIS service, significantly improving developer experience and data integrity.

## Sync Tables

### GisRestServicesProvider

This static table is the central registry for all your ArcGIS data sources. You populate this table with the names, URLs, and contact information for the municipal, county, or other GIS providers you wish to connect to.

### GisRestServicesDirectory

Dynamically syncs the contents of an ArcGIS REST Services Directory, allowing you to browse available folders and services.

### AllGisServices

Aggregates all discovered services from every provider in your registry into a single, hierarchical table for a complete overview of your available data.

### Feature Data Sync Tables

This pack provides a full suite of sync tables to deconstruct feature services into their core components, enabling highly granular data access:
- **GisFeatureLayers**: Syncs all layers within a Feature Service.
- **GisFeatureLayerFields**: Syncs the schema (field names, types) for a specific layer.
- **GisFeatureLayerFeatures**: Syncs the actual feature data (rows).
- **GisFeatureLayerFeatureAttributes**: Syncs only the non-spatial attributes of features.
- **GisFeatureLayerFeatureGeometry**: Syncs only the geometric data (points, lines, polygons) of features.

## Formulas

This pack includes a rich library of formulas for in-depth analysis.

### Query & Inspection

- `QueryFeatures(service, fields, where, maxResults)`: Query specific features from a service with an SQL-like filter.
- `InspectService(service)`: Get all fields and their types for a given service.
- `ListFeatureLayers(service)`: List all layers within a Feature Service.
- `ListAllArcGISServices(baseUrl)`: List all discovered services from a base URL.

### Statistical Analysis

- `CalculateAverage(service, valueField, groupByField)`: Calculate average values, grouped by a category.
- `CountFieldValues(service, field)`: Analyze the distribution of values in a field.
- `AnalyzeRanges(service, field, numRanges)`: Analyze the distribution of numeric values across a set of ranges.
- `CalculateStats(service, valueField, where, groupByField)`: Calculate comprehensive statistics (min, max, mean, stddev) for a field.

### Spatial Analysis

- `SpatialQuery(service, lat, long, distance, fields)`: Find features within a specific radius of a point.
- `FindNearest(fromService, toService, lat, long, count)`: Find the nearest features from one service to a point.

### Temporal Analysis

- `AnalyzeTimeField(service, dateField, timeUnit)`: Analyze temporal patterns in your data by "YEAR", "MONTH", or "DOW" (Day of Week).

## Custom Cards

### ParcelCard

Provides a detailed, multi-faceted view of property parcel data, with dedicated sections for:
- **Tax History**: Historical tax assessment and payment information.
- **Sales History**: A timeline of property sales, including prices and dates.
- **Ownership**: Current and past ownership records.
- **Zoning**: Current zoning designation and links to relevant ordinances.

## Use Cases

- **Advanced Real Estate Analysis**: Correlate property sales data with zoning changes and tax history.
- **Municipal Asset Management**: Create a comprehensive, queryable database of all city or county GIS assets.
- **Automated Data Reporting**: Use formulas to generate dynamic reports on property value distribution, demographic trends, or environmental data.
- **Developer & GIS Prototyping**: Use the `inspector` to quickly scaffold Coda pack integrations for new ArcGIS endpoints.

## Author

Created by **Rami Isaac**  
GitHub: [github.com/ramiisaac](https://github.com/ramiisaac)

## License

ISC License