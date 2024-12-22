import * as coda from '@codahq/packs-sdk';
import { ArcGISHelper } from '../helpers/arcgis';
import { generateResultType } from '../helpers/schemaHelper';
import { AllGisServicesSchema } from '../schemas/AllGisServicesSchema';
import { ArcGISResponse } from '../types/common';

async function syncAllGisServices(
  params: [string],
  context: coda.SyncExecutionContext,
): Promise<coda.SyncFormulaResult<string, string, typeof AllGisServicesSchema>> {
  const [url] = params;
  const normalizedUrl = ArcGISHelper.validateUrl(url);

  try {
    const response = await context.fetcher.fetch({
      method: 'GET',
      url: `${normalizedUrl}?f=json`,
    });

    const arcgisResponse = response.body as ArcGISResponse;

    if (!arcgisResponse || !arcgisResponse.services) {
      throw new coda.UserVisibleError('No services found at this URL.');
    }

    const services: coda.SchemaType<typeof AllGisServicesSchema>[] = arcgisResponse.services.map((service, index) => {
      return {
        id: `${index}_${service.name}`,
        name: service.name,
        type: service.type,
        url: `${normalizedUrl}/${service.name}`,
        description: service.description || '',
        status: '',
        lastUpdated: '',
        capabilities: [],
        metadata: '',
        authentication: '',
      };
    });
    return {
      result: services,
    };
  } catch (error) {
    if (error instanceof coda.UserVisibleError) {
      throw error;
    }
    throw new coda.UserVisibleError('Failed to fetch services.');
  }
}

export const AllGisServices: coda.SyncTableOptions<
  string,
  string,
  coda.ParamDefs,
  typeof AllGisServicesSchema,
  coda.SyncExecutionContext
> = {
  name: 'AllGisServices',
  description: 'Lists all services from the specified ArcGIS REST endpoint.',
  identityName: 'url',
  schema: AllGisServicesSchema,
  formula: {
    name: 'SyncAllGisServices',
    description: 'Syncs all services from the specified ArcGIS REST endpoint.',
    parameters: [
      coda.makeParameter({
        type: coda.ParameterType.String,
        name: 'url',
        description: 'URL of the ArcGIS REST endpoint.',
        required: true,
      }),
    ],
    execute: async (params, context) => {
      const url = params[0] as string;
      return syncAllGisServices([url], context);
    },
  },
  connectionRequirement: coda.ConnectionRequirement.Optional,
};

export const AllGisServicesResult = generateResultType(AllGisServicesSchema);
