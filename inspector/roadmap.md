# @inspector - Roadmap

## High Priority

- [ ] Schema Inference
  - [ ] Infer JSON schema from scraped ArcGIS responses
  - [ ] Add CLI option for schema output
  - [ ] Improve type generation accuracy using schema

- [ ] Authentication Support
  - [ ] Token-based auth for ArcGIS services
  - [ ] Username/password and token options
  - [ ] Secure credential storage

- [ ] Error Handling
  - [ ] User-friendly error messages
  - [ ] Error codes for common issues
  - [ ] Request retry with exponential backoff

- [ ] Config File Validation
  - [ ] Schema validation for config.yml
  - [ ] Clear validation error messages
  - [ ] Config validation command

- [ ] Yarn/NPM Package SDK
  - [ ] Publish to NPM and Yarn as @ramiisaac/inspector/sdk
  - [ ] Documentation and examples (* low priority)
  - [ ] Versioning and release process (* low priority)

## Medium Priority

- [ ] Performance Optimization
  - [ ] Queue-based service traversal
  - [ ] Progress indicators
  - [ ] Rate limit handling

- [ ] Type Generation
  - [ ] Custom interface naming
  - [ ] Optional property controls
  - [ ] Property exclusion options

- [ ] CLI Enhancements
  - [ ] Endpoint filtering
  - [ ] Multiple output formats
  - [ ] Dry run mode
  - [ ] Verbose logging
  - [ ] Config import/export

- [ ] Discovery Caching
  - [ ] Cache discovery results
  - [ ] Configurable cache duration
  - [ ] Cache clear command

- [ ] SQLite Database
  - [ ]

## Lower Priority

- [ ] GraphQL Support
  - [ ] GraphQL endpoint scraping
  - [ ] GraphQL schema handling
  - [ ] Type generation for GraphQL

- [ ] UI Improvements
  - [ ] Enhanced progress display
  - [ ] Interactive config editor
  - [ ] Clearer CLI output

- [ ] Additional Endpoints
  - [ ] Feature Layer support
  - [ ] Map Service support
  - [ ] Portal Item support
  - [ ] Various ArcGIS endpoints (REST, WMS/WFS, etc)

## Future Ideas

- [ ] Plugin system
- [ ] GUI interface
- [ ] Tool integrations

This roadmap is subject to change based on user feedback and project needs.
