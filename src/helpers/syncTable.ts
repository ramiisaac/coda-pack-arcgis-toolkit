import * as coda from "@codahq/packs-sdk";
import {IFeature} from "@esri/arcgis-rest-request";

import {ValidationError} from "../errors/ValidationError";
import {QueryParameters} from "../types/schemas";
import {ArcGISHelper} from "./arcgis";
import {CodaErrorHandler} from "./errorHandler";

type LooseSyncResult = {
  result: Array<Record<string, unknown>>;
};

type LooseSyncFormula = {
  name: string;
  description: string;
  parameters: coda.ParamDefs;
  execute: (
    params: unknown[],
    context: coda.SyncExecutionContext,
  ) => Promise<LooseSyncResult>;
};

type LooseSyncTableStatic = {
  tableName: string;
  description: string;
  identityName: string;
  schema: coda.ObjectSchemaDefinition<string, string>;
  formula: LooseSyncFormula;
  connectionRequirement: coda.ConnectionRequirement;
};

export abstract class BaseSyncTable {
  public static tableName = "";
  public static description = "";
  public static identityName = "";
  public static schema = coda.makeObjectSchema({
    properties: {
      id: {type: coda.ValueType.String, required: true},
    },
    idProperty: "id",
    displayProperty: "id",
  });
  public static formula: LooseSyncFormula = {
    name: "",
    description: "",
    parameters: [],
    execute: async () => ({result: []}),
  };
  public static connectionRequirement = coda.ConnectionRequirement.Optional;

  protected constructor(
    options?: Partial<coda.SyncTableOptions<any, any, any, any, any, any>>,
  ) {
    if (!options) {
      return;
    }

    const ctor = this.constructor as unknown as LooseSyncTableStatic;

    if (options.name) {
      ctor.tableName = options.name;
    }
    if (options.description !== undefined) {
      ctor.description = options.description;
    }
    if (options.identityName) {
      ctor.identityName = options.identityName;
    }
    if (options.schema) {
      ctor.schema = options.schema as coda.ObjectSchemaDefinition<
        string,
        string
      >;
    }
    if (options.formula) {
      const formula = options.formula as unknown as {
        name?: string;
        description?: string;
        parameters?: coda.ParamDefs;
        execute?: (
          params: unknown[],
          context: coda.SyncExecutionContext,
        ) => Promise<LooseSyncResult> | LooseSyncResult;
      };

      ctor.formula = {
        name: formula.name ?? "",
        description: formula.description ?? "",
        parameters: formula.parameters ?? [],
        execute: async (params, context) => {
          if (!formula.execute) {
            return {result: []};
          }
          return await formula.execute(params, context);
        },
      };
    }
    if (options.connectionRequirement) {
      ctor.connectionRequirement = options.connectionRequirement;
    }
  }

  public validateUrl(url: string): string {
    try {
      return ArcGISHelper.validateUrl(url);
    } catch (error) {
      if (error instanceof ValidationError) {
        throw new coda.UserVisibleError(error.message);
      }
      throw error;
    }
  }

  public handleError(error: unknown): never {
    return new CodaErrorHandler().handle(error);
  }

  public async fetchWithPagination<R extends IFeature>(
    context: coda.SyncExecutionContext,
    url: string,
    params: QueryParameters,
    pageSize: number = 1000,
  ): Promise<R[]> {
    try {
      return await ArcGISHelper.fetchAllPages<R>(
        context,
        url,
        params,
        pageSize,
      );
    } catch (error) {
      return this.handleError(error);
    }
  }

  public static getSyncTable(this: LooseSyncTableStatic): coda.SyncTable {
    return coda.makeSyncTable({
      name: this.tableName,
      description: this.description,
      identityName: this.identityName,
      schema: this.schema,
      formula: this.formula as unknown as coda.SyncTableOptions<
        any,
        any,
        any,
        any,
        any,
        any
      >["formula"],
      connectionRequirement: this.connectionRequirement,
    });
  }
}

export function SyncTable<T extends new (...args: any[]) => BaseSyncTable>(
  target: T,
): T {
  return class extends target {
    static [Symbol.toPrimitive](): coda.SyncTable {
      return (this as unknown as typeof BaseSyncTable).getSyncTable();
    }
  };
}
