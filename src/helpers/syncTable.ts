// src/helpers/syncTable.ts

import * as coda from '@codahq/packs-sdk';
import { ObjectSchema, ParamDefs, SyncExecutionContext, SyncTableOptions } from '@codahq/packs-sdk';
import { IFeature } from '@esri/arcgis-rest-request';
import { ValidationError } from '../errors/ValidationError';
import { ArcGISHelper } from './arcgis';
import { CodaErrorHandler } from './errorHandler';

export interface SyncTableDef<T> {
  name: string;
  description: string;
  identityName: string;
  schema: ObjectSchema<string, string>;
  formula: {
    name: string;
    description: string;
    parameters: ParamDefs;
    execute: (params: coda.ParamValues<ParamDefs>, context: coda.SyncExecutionContext) => Promise<{ result: T[] }>;
  };
}

export abstract class BaseSyncTable<T extends Record<string, any>> {
  public static tableName: string;
  public static description: string;
  public static identityName: string;
  public static schema: ObjectSchema<string, string>;
  public static formula: {
    name: string;
    description: string;
    parameters: ParamDefs;
    execute: (params: any, context: coda.SyncExecutionContext) => Promise<{ result: any[] }>;
  };

  protected constructor(
    options: SyncTableOptions<string, string, ParamDefs, ObjectSchema<string, string>, SyncExecutionContext>,
  ) {
    const cls = this.constructor as any;
    cls.tableName = options.name;
    cls.identityName = options.identityName;
    cls.description = options.description || '';
    cls.schema = options.schema;
    cls.formula = {
      ...options.formula,
      execute: async (params: coda.ParamValues<ParamDefs>, context: coda.SyncExecutionContext) => {
        try {
          const { result } = await options.formula.execute(params, context);
          return { result: result as T[] };
        } catch (error) {
          this.handleError(error);
        }
      },
    };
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

  public handleError(error: any): never {
    const errorHandler = new CodaErrorHandler();
    errorHandler.handle(error);
    throw new coda.UserVisibleError(error.message);
  }

  public async fetchWithPagination<R extends IFeature>(
    context: SyncExecutionContext,
    url: string,
    params: any,
    pageSize: number = 1000,
  ): Promise<R[]> {
    try {
      return await ArcGISHelper.fetchAllPages<R>(context, url, params, pageSize);
    } catch (error) {
      this.handleError(error);
    }
  }

  public static getSyncTable(): coda.SyncTable {
    return coda.makeSyncTable({
      name: this.tableName,
      description: this.description,
      identityName: this.identityName,
      schema: this.schema,
      formula: this.formula,
      connectionRequirement: coda.ConnectionRequirement.Optional,
    });
  }
}

declare function setTimeout(callback: () => void, ms: number): number;

export function SyncTable<T extends new (...args: any[]) => BaseSyncTable<any>>(target: T) {
  return class extends target {
    static [Symbol.toPrimitive](): coda.SyncTable {
      return (this as any).getSyncTable();
    }
  };
}
