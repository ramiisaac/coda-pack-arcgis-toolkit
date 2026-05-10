# Contributing

## Development Setup

```bash
# Clone repo
git clone <repo>
cd inspector

# Install dependencies
pnpm install

# Build
pnpm build

# Run tests
pnpm test
```

## Project Structure

```
src/
  commands/      # CLI commands
  utils/         # Shared utilities
  __tests__/     # Test files
```

## Code Style

- Use TypeScript strict mode
- Follow ESLint rules
- Write tests for new features
- Document public APIs
- Keep functions focused and small
- Use meaningful variable names

## Git Workflow

1. Fork repository
2. Create feature branch
3. Make changes
4. Run tests
5. Submit PR

## Commit Messages

Format: `type(scope): message`

Types:

- feat: New feature
- fix: Bug fix
- docs: Documentation
- test: Tests
- refactor: Code refactoring
- chore: Maintenance

## Pull Requests

1. Update CHANGELOG.md
2. Update documentation
3. Add tests
4. Pass CI checks
5. Get code review

## Release Process

1. Update version in package.json
2. Update CHANGELOG.md
3. Create git tag
4. Build and test
5. Publish to npm

## Testing

```bash
# Run all tests
pnpm test

# Watch mode
pnpm test:watch

# Coverage
pnpm test:coverage
```

## Documentation

- Update README.md
- Document new features
- Add JSDoc comments
- Update type definitions
