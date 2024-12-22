import * as coda from '@codahq/packs-sdk';

export const TokenResponseSchema = coda.makeObjectSchema({
  properties: {
    access_token: { type: coda.ValueType.String },
    token_type: { type: coda.ValueType.String },
    expires_in: { type: coda.ValueType.Number },
  },
});

export type TokenResponse = coda.SchemaType<typeof TokenResponseSchema>;
