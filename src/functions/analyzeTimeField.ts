import * as coda from "@codahq/packs-sdk";
import {FeatureResponse} from "../types/schemas";

export async function analyzeTimeField(
  tableName: string,
  fieldName: string,
  whereClause: string | undefined,
  context: coda.ExecutionContext,
): Promise<any> {
  try {
    const queryParams: Record<string, any> = {
      f: "json",
      where: whereClause || "1=1",
      outFields: fieldName,
      returnGeometry: false,
    };
    const url = `https://arcgis.com/arcgis/rest/services/${tableName}/FeatureServer/0/query`;
    const response = await context.fetcher.fetch({
      url: url,
      method: "GET",
      qs: queryParams,
    });
    if (response.status !== 200) {
      throw new coda.UserVisibleError(
        `Failed to fetch data: ${response.status} ${response.body}`,
      );
    }
    const featureResponse = response.body as FeatureResponse;
    if (!featureResponse.features) {
      return null;
    }
    const values = featureResponse.features.map(
      feature => feature.attributes[fieldName],
    );
    const validDates = values.filter(
      value => value !== null && !isNaN(new Date(value as any).getTime()),
    );
    const minDate =
      validDates.length > 0
        ? new Date(
            Math.min(...validDates.map(d => new Date(d as any).getTime())),
          )
        : undefined;
    const maxDate =
      validDates.length > 0
        ? new Date(Math.max(...validDates.map(d => new Date(d).getTime())))
        : undefined;
    return {
      totalCount: values.length,
      validDateCount: validDates.length,
      invalidDateCount: values.length - validDates.length,
      minDate: minDate?.toISOString(),
      maxDate: maxDate?.toISOString(),
    };
  } catch (error: any) {
    if (error instanceof coda.UserVisibleError) {
      throw error;
    } else {
      throw new coda.UserVisibleError(`Failed to analyze time field: ${error}`);
    }
  }
}
