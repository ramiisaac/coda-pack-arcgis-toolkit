# @inspector - Roadmap

## High Priority

- [x] Schema Inference
  - [x] Infer JSON schema from scraped ArcGIS responses
  - [x] Add CLI option for schema output
  - [x] Improve type generation accuracy using schema

- [x] Authentication Support
  - [x] Token-based auth for ArcGIS services
  - [x] Username/password and token options
  - [x] Secure credential storage

- [x] Error Handling
  - [x] User-friendly error messages
  - [x] Error codes for common issues
  - [x] Request retry with exponential backoff

- [x] Config File Validation
  - [x] Schema validation for config.yml
  - [x] Clear validation error messages
  - [x] Config validation command

- [x] Yarn/NPM Package SDK
  - [x] Publish to NPM and Yarn as @ramiisaac/inspector/sdk
  - [x] Documentation and examples
  - [x] Versioning and release process

## Medium Priority

- [x] Performance Optimization
  - [x] Queue-based service traversal
  - [x] Progress indicators
  - [x] Rate limit handling

- [x] Type Generation
  - [x] Custom interface naming
  - [x] Optional property controls
  - [x] Property exclusion options

- [x] CLI Enhancements
  - [x] Endpoint filtering
  - [x] Multiple output formats
  - [x] Dry run mode
  - [x] Verbose logging
  - [x] Config import/export

- [x] Discovery Caching
  - [x] Cache discovery results
  - [x] Configurable cache duration
  - [x] Cache clear command

- [x] SQLite Database
  - [x] Schema design for storing service metadata
  - [x] Query interface for local data
  - [x] Sync mechanism with remote services

## Lower Priority

- [x] GraphQL Support
  - [x] GraphQL endpoint scraping
  - [x] GraphQL schema handling
  - [x] Type generation for GraphQL

- [x] UI Improvements
  - [x] Enhanced progress display
  - [x] Interactive config editor
  - [x] Clearer CLI output

- [x] Additional Endpoints
  - [x] Feature Layer support
  - [x] Map Service support
  - [x] Portal Item support
  - [x] Various ArcGIS endpoints (REST, WMS/WFS, etc)

## Future Ideas

- [ ] Plugin system
- [ ] GUI interface
- [ ] Tool integrations

This roadmap is subject to change based on user feedback and project needs.
