// ../src/cards/ParcelCard.ts

import * as coda from '@codahq/packs-sdk';
import { CodaApiClient } from '../helpers/apiClient';
import { formatDate } from '../helpers/arcgis';
import { makeCard } from '../helpers/card';
import { CodaErrorHandler } from '../helpers/errorHandler';
import { ParcelCardResult, ParcelCard_Schema } from '../schemas/ParcelCard_Schema';
import { ApiClient, CardExecutor, QueryParameters } from '../types/common';

// Removed the interface and use the schema instead
// interface ParcelAttributes {
//   PARCEL_ID: string;
//   ADDRESS: string;
//   VALUE: number;
//   ACRES: number;
//   ZONING: string;
//   SALE_DATE: string;
// }

// interface ParcelCardResult {
//   name: string;
//   description: string;
//   address: string;
//   value: number;
//   acres: number;
//   zoning: string;
//   saleDate: string;
//   url: string;
// }

// Define the schema for the parcel card
// const ParcelSchema = coda.makeObjectSchema({
//   properties: {
//     name: { type: coda.ValueType.String },
//     description: { type: coda.ValueType.String },
//     address: { type: coda.ValueType.String },
//     value: { type: coda.ValueType.Number },
//     acres: { type: coda.ValueType.Number },
//     zoning: { type: coda.ValueType.String },
//     saleDate: { type: coda.ValueType.String },
//     url: { type: coda.ValueType.String },
//   },
// });

class ParcelCardExecutor
  implements
    CardExecutor<
      [coda.ParamDef<coda.ParameterType.Number>, coda.ParamDef<coda.ParameterType.Number | undefined>],
      ParcelCardResult
    >
{
  private apiClient: ApiClient;
  private errorHandler: CodaErrorHandler;

  constructor(context: coda.ExecutionContext) {
    this.apiClient = new CodaApiClient(context);
    this.errorHandler = new CodaErrorHandler();
  }

  async execute(
    [parcelId, value]: [number, number | undefined],
    context: coda.ExecutionContext,
  ): Promise<ParcelCardResult> {
    try {
      const parcelUrl = `https://arcgis.com/arcgis/rest/services/Parcels/FeatureServer/0/query`;
      const queryParams: QueryParameters = {
        f: 'json',
        where: `OBJECTID=${parcelId}`,
        outFields: '*',
      };
      const urlWithParams = coda.withQueryParams(parcelUrl, queryParams);
      const response = await this.apiClient.fetch<{ features: any[] }>(urlWithParams, {
        method: 'GET',
        url: urlWithParams,
      });
      const feature = response.features[0];
      const attributes = feature.attributes;

      return {
        name: `Parcel ${attributes.PARCEL_ID}`,
        description: `Parcel details for ${attributes.PARCEL_ID}`,
        address: attributes.ADDRESS,
        value: attributes.VALUE,
        acres: attributes.ACRES,
        zoning: attributes.ZONING,
        saleDate: formatDate(attributes.SALE_DATE),
        url: parcelUrl,
      };
    } catch (error) {
      return this.errorHandler.handle(error);
    }
  }
}

// Export the parcel card formula
export const ParcelCard = makeCard({
  name: 'Parcel',
  description: 'Displays detailed information about a parcel.',
  schema: ParcelCard_Schema,
  execute: async ([parcelId, value]: [number, number | undefined], context) => {
    const executor = new ParcelCardExecutor(context);
    return executor.execute([parcelId, value], context);
  },
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: 'parcelId',
      description: 'The unique identifier of the parcel',
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: 'value',
      description: 'The assessed value of the parcel.',
      optional: true,
    }),
  ],
  cacheTtlSecs: 300,
});
