# Source Code Directory Documentation

This comprehensive guide details the structure, patterns, and development guidelines for the source code. Use this as your primary reference when developing new features or maintaining existing code.

## Directory Structure

### `schemas/`

- Contains TypeScript interface and type definitions
- Each schema file should correspond to a specific domain model
- Follow naming pattern: `[model]Schema.ts` (e.g., `UserSchema.ts`)
- Include JSDoc comments for all interfaces and types
- Examples:

  ```typescript
  // userSchema.ts
  export interface UserSchema {
    id: string;
    name: string;
    preferences: UserPreferencesSchema;
  }
  ```

### `authentication/`

- Houses all authentication-related logic
- Key files:
  - `auth.ts` - Core authentication logic
  - `session.ts` - Session management
  - `tokens.ts` - Token handling
  - `permissions.ts` - Permission checking
- Keep sensitive information in environment variables
- Implement proper error handling for auth failures

### `helpers/`

- Utility functions and shared logic
- Organize by domain or functionality
- Each helper should be focused and well-documented
- Include unit tests for all helpers
- Examples of helper categories:
  - `dateHelpers.ts` - Date manipulation functions
  - `stringHelpers.ts` - String manipulation utilities
  - `validationHelpers.ts` - Input validation functions
  - `formatHelpers.ts` - Data formatting utilities

### `pack.ts`

- Main configuration and initialization
- Export public APIs and interfaces
- Configure global settings
- Initialize core services
- Structure:

  ```typescript
  // pack.ts
  export const initialize = () => {...}
  export const getConfig = () => {...}
  export const registerHandlers = () => {...}
  ```

### `formulas/`

- Core business logic implementation
- Organize by domain/feature
- Follow naming pattern: `[feature]Formulas.ts`
- Include error handling and input validation
- Structure each formula file:

  ```typescript
  // userFormulas.ts
  export const getUserData = async () => {...}
  export const updateUserPreferences = async () => {...}
  ```

### `cards/`

- UI components and visualizations
- Each card should be self-contained
- Include styles and logic in separate files
- Follow naming pattern:
  - `[CardName]/`
    - `index.ts` - Main export
    - `[CardName].tsx` - Component
    - `[CardName].styles.ts` - Styles
    - `[CardName].types.ts` - Types
    - `[CardName].test.ts` - Tests

### `syncTables/`

- Data synchronization implementations
- Each sync table should handle one data type
- Include retry logic and error handling
- Follow naming pattern: `[model]SyncTable.ts`
- Structure:

  ```typescript
  // userSyncTable.ts
  export class UserSyncTable {
    sync(): Promise<void> {...}
    validate(): Promise<boolean> {...}
    handleError(error: Error): void {...}
  }
  ```

## File Naming Conventions

1. Use camelCase for files: `userHelpers.ts`
2. Use PascalCase for components: `UserCard.tsx`
3. Use dot notation for specific file types: `UserCard.styles.ts`
4. Test files should end with `.test.ts` or `.spec.ts`

## Code Organization Within Files

1. Imports

   ```typescript
   // 1. External imports
   import React from 'react';
   // 2. Internal imports from other directories
   import { UserSchema } from '../schemas/userSchema';
   // 3. Internal imports from same directory
   import { styles } from './styles';
   ```

2. Type Definitions

   ```typescript
   interface Props {
     // Props definition
   }
   
   type State = {
     // State definition
   }
   ```

3. Constants

   ```typescript
   const DEFAULT_VALUES = {
     // Constants definition
   }
   ```

4. Component/Function Implementation

   ```typescript
   export function Component() {
     // Implementation
   }
   ```

## Development Guidelines

### Adding New Features

1. Create necessary schema definitions first
2. Implement helper functions if needed
3. Add core logic in formulas
4. Create UI components in cards
5. Update sync tables if required
6. Add tests for all new code
7. Update documentation

### Modifying Existing Code

1. Review existing implementation
2. Maintain backward compatibility
3. Update tests
4. Update related documentation
5. Consider impact on other modules

### Error Handling

1. Use typed errors:

   ```typescript
   class CustomError extends Error {
     constructor(message: string, public code: string) {
       super(message);
     }
   }
   ```

2. Implement proper error boundaries
3. Log errors appropriately
4. Provide user-friendly error messages

### Testing

1. Unit tests for all helpers and formulas
2. Integration tests for sync tables
3. Component tests for cards
4. Use meaningful test descriptions
5. Follow arrange-act-assert pattern

### Performance Considerations

1. Lazy load components where possible
2. Implement proper memoization
3. Use efficient data structures
4. Cache expensive computations
5. Monitor bundle size

## Best Practices

### TypeScript Usage

1. Always use proper types
2. Avoid `any` type
3. Use generics when appropriate
4. Enable strict mode
5. Document complex types

### Component Development

1. Use functional components
2. Implement proper prop types
3. Use hooks effectively
4. Keep components focused
5. Extract reusable logic

### State Management

1. Use appropriate state solutions
2. Implement proper caching
3. Handle loading states
4. Manage side effects
5. Consider state persistence

## Common Patterns

### Data Fetching

```typescript
const fetchData = async () => {
  try {
    // Set loading state
    // Fetch data
    // Update state
  } catch (error) {
    // Handle error
  } finally {
    // Clean up
  }
}
```

### Error Boundaries

```typescript
class ErrorBoundary extends React.Component {
  // Implementation
}
```

### Custom Hooks

```typescript
const useCustomHook = () => {
  // Hook implementation
}
```

## Contributing

1. Follow the established patterns
2. Write clear commit messages
3. Add/update tests
4. Update documentation
5. Submit detailed pull requests

## Documentation

1. Use JSDoc for all public APIs
2. Keep readme files updated
3. Document breaking changes
4. Include usage examples
5. Maintain changelog

This documentation should serve as a comprehensive reference for development. Refer back to it when:

- Starting new feature development
- Modifying existing code
- Organizing new files or directories
- Implementing patterns and best practices
- Troubleshooting issues

Remember to keep this documentation updated as the codebase evolves.

# ArcGIS Pack Development Checklist

## Type Fixes

- [x] Fixed ParamDefs type definition
- [x] Corrected QueryParameters interface
- [x] Added proper type for FeatureResponse
- [x] Removed any usage in formula definitions

## Function Implementations

- [x] Updated makeCard implementation
- [x] Fixed formula execution contexts
- [x] Corrected parameter handling
- [x] Improved error handling

## Code Quality

- [x] Added proper TypeScript types
- [x] Removed duplicate functions
- [x] Fixed ESLint warnings
- [x] Added proper documentation

## Testing

- [ ] Add unit tests for helpers
- [ ] Add integration tests for formulas
- [ ] Test error handling
- [ ] Verify parameter validation

## Documentation

- [ ] Update API documentation
- [ ] Add usage examples
- [ ] Document error handling
- [ ] Add troubleshooting guide
