# Technical Spec: Creating Sync Tables Outside pack.ts

## Types of Sync Tables

1. **Regular Sync Tables** (`SyncTableOptions`)

```typescript
export const MyTable: coda.SyncTableOptions<
  IdType,
  IdentityType,
  coda.ParamDefs,
  typeof SchemaName
> = {
  name: "string",
  description: "string",
  identityName: "string",
  schema: SchemaName,
  formula: {
    name: "string",
    description: "string",
    parameters: [],
    execute: async function([], context) {}
  }
};
```

2. **Dynamic Sync Tables** (`DynamicSyncTableOptions`)

```typescript
export const MyDynamicTable: coda.DynamicSyncTableOptions<
  IdType,
  IdentityType,
  coda.ParamDefs,
  typeof SchemaName
> = {
  name: "string",
  description: "string",
  identityName: "string",
  getSchema: coda.makeMetadataFormula(async () => SchemaName),
  formula: {
    name: "string",
    description: "string",
    parameters: [],
    execute: async function([], context) {}
  },
  // Optional dynamic features
  listDynamicUrls?: async function() {},
  getName?: coda.MetadataFormula,
  getDisplayUrl?: coda.MetadataFormula
};
```

## Registration in pack.ts

```typescript
pack.addSyncTable(MyTable);
pack.addDynamicSyncTable(MyDynamicTable);
```

## Key Differences

- Regular tables have static `schema`
- Dynamic tables use `getSchema` function
- Dynamic tables support additional URL/display methods
- Both require proper type definitions and formula implementation
