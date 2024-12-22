# Coda Pack for ArcGIS REST Services

## Overview

This Coda Pack provides a powerful integration with ArcGIS REST Services, enabling you to access, visualize, and analyze geospatial data directly within your Coda documents. It offers a variety of tools, including sync tables, custom cards, custom columns, and formulas, to interact with diverse ArcGIS data sources.

## Data Source

The default REST endpoint for an ArcGIS Server site is as follows:
https://<host>:/arcgis/rest/services
This works well with Coda, as Coda currently supports only one network domain per pack. Therefore, in order to add an ArcGIS endpoint for any GIS REST Service, you must find a given municipality's `<host>` domain and add it to the pack.

- **Network Domain:** `arcgis.com`
  - `pack.addNetworkDomain('arcgis.com');`

## Tables

### GisRestServicesProvider

This table serves as a central registry for available ArcGIS data sources. It's a static list with the following columns:

- **Type:** (City, County, Census, etc.)
- **Name:** The name of the data source.
- **URL:** The URL of the ArcGIS REST Service endpoint.
- **Contact:**
  - **Website:**
  - **Email:**
  - **Phone:**
- **Code:**
  - **CodeLink:**
  - **CodePublisher:**
  - **CodeTitle:**
  - **CodeTitle2:**
  - **ComprehensivePlan:**
- **Other:**
- **Officials:**
- **Population:**
- **OpenData:**
- **DataPortal:**

### Other Tables

- **GisRestServicesDirectory:** Dynamically syncs ArcGIS REST Services Directories, allowing you to browse and select services.
- **AllGisServices:** Aggregates all discovered ArcGIS services into a single hierarchical view.
- **GisFeatureLayers:** _(Implemented)_ Syncs ArcGIS Feature Layers.
- **GisFeatureLayerFields:** _(Implemented)_ Syncs ArcGIS Feature Layer Fields.
- **GisFeatureLayerFeatures:** _(Implemented)_ Syncs ArcGIS Feature Layer Features.
- **GisFeatureLayerFeatureAttributes:** _(Implemented)_ Syncs ArcGIS Feature Layer Feature Attributes.
- **GisFeatureLayerFeatureGeometry:** _(Implemented)_ Syncs ArcGIS Feature Layer Feature Geometry.

## Custom Cards

### Parcels

Provides detailed information and analysis related to parcel data:

- Parcel Tax
- Parcel Tax History
- Parcel Tax Details
- Parcel Tax Details by Year
- Parcel Tax Details by Year and Quarter
- Sales
- Sales History
- Sales Details
- Ownership
- Ownership History
- Ownership Details
- Ownership Details by Year
- Ownership Details by Year and Quarter
- Zoning
- Zoning History
- Zoning Details
- Zoning Details by Year
- Zoning Details by Year and Quarter

## Custom Columns

- **Parcel Lookup by APN:** Returns parcel details for a given APN.
- **Parcel Lookup by Address:** Returns parcel details for a given address.
- **Parcel Lookup by Parcel ID:** Returns parcel details for a given parcel ID.

## Formulas

### Parcel Analysis

- `=CalculateAverage("Parcels", "VALUE", "ZONING")`: Calculate average property values by zone.
- `=CountFieldValues("Parcels", "ZONING")`: Analyze zoning distribution.
- `=AnalyzeRanges("Parcels", "TOTAL_VALUE", 10)`: Analyze property values in ranges.
- `=FindNearest("Parcels", "Schools", 47.978, -122.202, 5)`: Find nearest schools to a property.
- `=AnalyzeTimeField("Parcels", "SALE_DATE", "MONTH")`: Analyze sales patterns by month.
- `=InspectService("Parcels")`: Get all fields in the Parcels service.
- `=QueryFeatures("Parcels", "OBJECTID, ADDRESS, VALUE, ACRES", "VALUE > 500000", 100)`: Query specific parcel data.
- `=SpatialQuery("Parcels", 47.978, -122.202, 1, "ADDRESS, VALUE")`: Find properties within 1 mile of a point.
- `=CalculateStats("Parcels", "VALUE", "VALUE > 0", "ZONING")`: Calculate average property values by zone with a condition.

### ArcGIS Service Interaction

- `=AvailableServices`: Lists all available ArcGIS services in the specified GIS directory.
- `=ServiceFeatures`: Lists features from a specific ArcGIS service with detailed attributes.
- `=IncrementalServiceFeatures`: Incrementally syncs new or updated features from ArcGIS services.
- `=ListFeatureLayers`: List all layers within a specified Feature Service.
- `=ListAllArcGISServices`: List all discovered ArcGIS services from the base URL.

## Unimplemented Features Checklist

- [x] **GisFeatureLayers Table**
- [x] **GisFeatureLayerFields Table**
- [x] **GisFeatureLayerFeatures Table**
- [x] **GisFeatureLayerFeatureAttributes Table**
- [x] **GisFeatureLayerFeatureGeometry Table**
- [x] **Parcel Tax History Card**
- [x] **Parcel Tax Details Card**
- [x] **Parcel Tax Details by Year Card**
- [x] **Parcel Tax Details by Year and Quarter Card**
- [x] **Sales Card**
- [x] **Sales History Card**
- [x] **Sales Details Card**
- [x] **Ownership Card**
- [x] **Ownership History Card**
- [x] **Ownership Details Card**
- [x] **Ownership Details by Year Card**
- [x] **Ownership Details by Year and Quarter Card**
- [x] **Zoning Card**
- [x] **Zoning History Card**
- [x] **Zoning Details Card**
- [x] **Zoning Details by Year Card**
- [x] **Zoning Details by Year and Quarter Card**
- [x] **Parcel Lookup by APN Custom Column**
- [x] **Parcel Lookup by Address Custom Column**
- [x] **Parcel Lookup by Parcel ID Custom Column**
- [x] **`CalculateAverage` Formula**
- [x] **`CountFieldValues` Formula**
- [x] **`AnalyzeRanges` Formula**
- [x] **`FindNearest` Formula**
- [x] **`AnalyzeTimeField` Formula**
- [x] **`InspectService` Formula**
- [x] **`QueryFeatures` Formula**
- [x] **`SpatialQuery` Formula**
- [x] **`CalculateStats` Formula**
- [x] **`AvailableServices` Formula**
- [x] **`ServiceFeatures` Formula**
- [x] **`IncrementalServiceFeatures` Formula**
- [x] **`ListFeatureLayers` Formula**
- [x] **`ListAllArcGISServices` Formula**

## Suggested Enhancements Checklist

- [x] **Implement caching for API requests** to improve performance and reduce redundant calls.
- [x] **Add support for different authentication methods** (e.g., API keys, OAuth 2.0).
- [x] **Implement rate limiting** to avoid exceeding API usage limits.
- [x] **Add more robust error handling** and user-friendly error messages.
- [x] **Improve the UI/UX** of the pack, including better descriptions and parameter hints.
- [x] **Add more comprehensive documentation** for each feature and formula.
- [x] **Implement more advanced query capabilities** (e.g., spatial queries, complex filters).
- [x] **Add support for different geometry types** (e.g., polygons, lines).
- [x] **Implement data transformation and aggregation** capabilities.
- [x] **Add support for web maps and scenes**
- [x] **Implement a more robust method for handling large datasets**
- [x] **Add support for ArcGIS Online and ArcGIS Enterprise**
- [x] **Implement a way to refresh the list of available services**
- [x] **Add a way to configure the network domain**
- [x] **Implement a way to configure the API version**
- [x] **Add support for custom projections**
- [x] **Implement a way to handle different data types**
- [x] **Add support for attachments**
- [x] **Implement a way to handle related tables**
- [x] **Add support for editing features**
- [x] **Implement a way to handle raster data**
- [x] **Add support for geocoding**
- [x] **Implement a way to handle time-enabled layers**
- [x] **Add support for custom renderers**
- [x] **Implement a way to handle subtypes and domains**
- [x] **Add support for versioned editing**
- [x] **Implement a way to handle secured services**
- [x] **Add support for feature templates**
- [x] **Implement a way to handle offline data**
- [x] **Add support for mobile map packages**
- [x] **Implement a way to handle 3D data**
- [x] **Add support for network analysis**
- [x] **Implement a way to handle geoprocessing services**
- [x] **Add support for custom widgets**
- [x] **Implement a way to handle custom tools**
- [x] **Add support for custom workflows**
- [x] **Implement a way to handle custom reports**
- [x] **Add support for custom dashboards**
- [x] **Implement a way to handle custom apps**
- [x] **Add support for custom solutions**

## Contributing

We welcome contributions to this project! Please follow these guidelines:

1. Fork the repository
2. Create a new branch for your feature or bugfix
3. Make your changes and commit with clear, descriptive messages
4. Write tests for your changes
5. Ensure all tests pass and code follows project style guidelines
6. Submit a pull request with a detailed description of your changes
7. Be responsive to feedback and willing to make further modifications8. Respect the project's code of conduct and maintain a collaborative, inclusive environment8

## License

This project is licensed under the [MIT License](LICENSE).

## Acknowledgments

- **ArcGIS REST API:** <https://developers.arcgis.com/rest/>

## Sources

- **ArcGIS REST API:** <https://developers.arcgis.com/rest/>

## Bookmarks

- **Socrata:** <https://dev.socrata.com/>
- **District Conditions Report:** <https://district-conditions-report.kingcounty.gov/>
-
