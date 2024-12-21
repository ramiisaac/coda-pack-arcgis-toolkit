
import * as coda from '@codahq/packs-sdk';

// Define the GetToken formula
export const GetToken = coda.makeFormula({
  name: 'GetToken',
  description: 'Gets an access token using the provided credentials',
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'clientId',
      description: 'Your ArcGIS client ID',
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'clientSecret',
      description: 'Your ArcGIS client secret',
    }),
  ],
  resultType: coda.ValueType.String,
  execute: async function (
    [clientId, clientSecret]: [string, string],
    context: coda.ExecutionContext
  ) {
    const response = await context.fetcher.fetch({
      method: 'POST',
      url: 'https://www.arcgis.com/sharing/rest/oauth2/token',
      form: {
        client_id: clientId,
        client_secret: clientSecret,
        grant_type: 'client_credentials',
        f: 'json',
      },
    });
    
    if (response.body.error) {
      throw new coda.UserVisibleError(
        `Authentication failed: ${response.body.error.message}`
      );
    }

    return response.body.access_token;
  },
});

// Define the RefreshToken formula
export const RefreshToken = coda.makeFormula({
  name: 'RefreshToken',
  description: 'Refreshes an access token using a refresh token',
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'refreshToken',
      description: 'Your ArcGIS refresh token',
    }),
  ],
  resultType: coda.ValueType.String,
  execute: async function (
    [refreshToken]: [string],
    context: coda.ExecutionContext
  ) {
    const response = await context.fetcher.fetch({
      method: 'POST',
      url: 'https://www.arcgis.com/sharing/rest/oauth2/token',
      form: {
        refresh_token: refreshToken,
        grant_type: 'refresh_token',
        f: 'json',
      },
    });

    if (response.body.error) {
      throw new coda.UserVisibleError(
        `Token refresh failed: ${response.body.error.message}`
      );
    }
    
    return response.body.access_token;
  },
});

// Define the ValidateToken formula
export const ValidateToken = coda.makeFormula({
  name: 'ValidateToken',
  description: 'Validates an access token',
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'token',
      description: 'The access token to validate',
    }),
  ],
  resultType: coda.ValueType.Boolean,
  execute: async function ([token]: [string], context: coda.ExecutionContext) {
    try {
      const response = await context.fetcher.fetch({
        method: 'GET',
        url: coda.withQueryParams(
          'https://www.arcgis.com/sharing/rest/portals/self',
          {
            f: 'json',
            token: token,
          }
        ),
      });
      return !response.body.error;
    } catch (error) {
      return false;
    }
  },
});

// ------------------------------------------------------------------------------------------------
// Deprecated - Do not remove from this file
// ------------------------------------------------------------------------------------------------

// import * as coda from '@codahq/packs-sdk';
// import { handleArcGISError } from '../helpers';

// interface TokenResponse {
//   access_token: string;
//   expires_in: number;
//   token_type: string;
// }

// export const GetToken = coda.makeFormula({
//   name: 'GetToken',
//   description: 'Retrieves the current ArcGIS API token',
//   parameters: [],
//   resultType: coda.ValueType.String,
//   execute: async function (
//     _args: [],
//     context: coda.ExecutionContext
//   ): Promise<string> {
//     const connection = context.syncContext?.connection;
//     if (!connection || !connection.apiToken) {
//       throw new coda.UserVisibleError('Not authenticated');
//     }
//     return connection.apiToken;
//   },
// });

// export const Authenticate = coda.makeFormula({
//   name: 'Authenticate',
//   description: 'Authenticates with ArcGIS and retrieves an API token.',
//   parameters: [
//     coda.makeParameter({
//       type: coda.ParameterType.String,
//       name: 'Client ID',
//       description: 'Your ArcGIS client ID.',
//       required: true,
//     }),
//     coda.makeParameter({
//       type: coda.ParameterType.String,
//       name: 'Client Secret',
//       description: 'Your ArcGIS client secret.',
//       required: true,
//     }),
//   ],
//   resultType: coda.ValueType.String,
//   execute: async function (
//     [clientId, clientSecret]: [string, string],
//     context: coda.ExecutionContext
//   ): Promise<string> {
//     try {
//       const url = 'https://arcgis.com/sharing/rest/oauth2/token/';
//       const params = new URLSearchParams({
//         client_id: clientId,
//         client_secret: clientSecret,
//         grant_type: 'client_credentials',
//         expiration: '3600',
//       });
//       const response = await context.fetcher.fetch({
//         method: 'POST',
//         url,
//         body: params,
//       });
//       const data = response.body as TokenResponse;
//       if (!data.access_token) {
//         throw new coda.UserVisibleError('Authentication failed.');
//       }
//       return data.access_token;
//     } catch (error) {
//       return handleArcGISError(error);
//     }
//   },
// }); 