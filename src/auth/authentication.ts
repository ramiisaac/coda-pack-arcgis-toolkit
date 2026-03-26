import * as coda from "@codahq/packs-sdk";

interface TokenResponse {
  token: string;
}

interface ValidateResponse {
  valid: boolean;
}

export const GetToken = coda.makeFormula({
  name: "GetToken",
  description: "Gets an authentication token.",
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "username",
      description: "ArcGIS username.",
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "password",
      description: "ArcGIS password.",
      required: true,
    }),
  ],
  resultType: coda.ValueType.String,
  execute: async ([username, password], context) => {
    try {
      let response = await context.fetcher.fetch({
        method: "POST",
        url: "https://arcgis.com/sharing/rest/generateToken",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: `username=${encodeURIComponent(username)}&password=${encodeURIComponent(password)}&referer=${encodeURIComponent("https://arcgis.com")}&expiration=60&f=json`,
      });

      let data = response.body as TokenResponse;
      return data.token;
    } catch (_error) {
      throw new coda.UserVisibleError("Failed to get authentication token.");
    }
  },
});

export const RefreshToken = coda.makeFormula({
  name: "RefreshToken",
  description: "Refreshes an authentication token.",
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "token",
      description: "Current token to refresh.",
      required: true,
    }),
  ],
  resultType: coda.ValueType.String,
  execute: async ([token], context) => {
    try {
      let response = await context.fetcher.fetch({
        method: "POST",
        url: "https://arcgis.com/sharing/rest/generateToken",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: `token=${encodeURIComponent(token)}&referer=${encodeURIComponent("https://arcgis.com")}&expiration=60&f=json`,
      });

      let data = response.body as TokenResponse;
      return data.token;
    } catch (_error) {
      throw new coda.UserVisibleError(
        "Failed to refresh authentication token.",
      );
    }
  },
});

export const ValidateToken = coda.makeFormula({
  name: "ValidateToken",
  description: "Validates an authentication token.",
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "token",
      description: "Token to validate.",
      required: true,
    }),
  ],
  resultType: coda.ValueType.Boolean,
  execute: async ([token], context) => {
    try {
      let response = await context.fetcher.fetch({
        method: "POST",
        url: "https://arcgis.com/sharing/rest/validateToken",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: `token=${encodeURIComponent(token)}&f=json`,
      });

      let data = response.body as ValidateResponse;
      return data.valid;
    } catch (_error) {
      return false;
    }
  },
});
