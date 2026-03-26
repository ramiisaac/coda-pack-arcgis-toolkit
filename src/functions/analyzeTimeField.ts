import * as coda from "@codahq/packs-sdk";
import {FeatureResponse} from "../types/schemas";

type AnalyzeTimeFieldResult = {
  totalCount: number;
  validDateCount: number;
  invalidDateCount: number;
  minDate?: string;
  maxDate?: string;
};

function isValidDateValue(value: unknown): value is string | number {
  if (typeof value !== "string" && typeof value !== "number") {
    return false;
  }

  return !Number.isNaN(new Date(value).getTime());
}

export async function analyzeTimeField(
  tableName: string,
  fieldName: string,
  whereClause: string | undefined,
  context: coda.ExecutionContext,
): Promise<AnalyzeTimeFieldResult | null> {
  try {
    const baseUrl = `https://arcgis.com/arcgis/rest/services/${tableName}/FeatureServer/0/query`;
    const url = coda.withQueryParams(baseUrl, {
      f: "json",
      where: whereClause || "1=1",
      outFields: fieldName,
      returnGeometry: false,
    });

    const response = await context.fetcher.fetch({
      method: "GET",
      url,
    });

    if (response.status !== 200) {
      throw new coda.UserVisibleError(
        `Failed to fetch data: ${response.status}`,
      );
    }

    const featureResponse = response.body as FeatureResponse;
    const features = featureResponse.features ?? [];

    if (features.length === 0) {
      return null;
    }

    const values = features.map(feature => feature.attributes[fieldName]);
    const validDateValues = values.filter(isValidDateValue);
    const timestamps = validDateValues.map(value => new Date(value).getTime());

    const minDate =
      timestamps.length > 0
        ? new Date(Math.min(...timestamps)).toISOString()
        : undefined;

    const maxDate =
      timestamps.length > 0
        ? new Date(Math.max(...timestamps)).toISOString()
        : undefined;

    return {
      totalCount: values.length,
      validDateCount: validDateValues.length,
      invalidDateCount: values.length - validDateValues.length,
      minDate,
      maxDate,
    };
  } catch (error: unknown) {
    if (error instanceof coda.UserVisibleError) {
      throw error;
    }

    const message = error instanceof Error ? error.message : String(error);
    throw new coda.UserVisibleError(`Failed to analyze time field: ${message}`);
  }
}
