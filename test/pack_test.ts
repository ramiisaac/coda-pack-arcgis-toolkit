import {expect} from "chai";
import {describe, it} from "mocha";
import {pack} from "../src/pack";
import * as coda from "@codahq/packs-sdk";
import {
  executeFormulaFromPackDef,
  executeSyncFormulaFromPackDef,
  newJsonFetchResponse,
  newMockExecutionContext,
  newMockSyncExecutionContext,
} from "@codahq/packs-sdk/dist/development";
import sinon from "sinon";

describe("Pack structure validation", () => {
  it("should have network domains configured", () => {
    expect(pack.networkDomains).to.be.an("array");
    expect(pack.networkDomains).to.include("arcgis.com");
  });

  it("should have formulas defined", () => {
    expect(pack.formulas).to.be.an("array");
    expect(pack.formulas.length).to.be.greaterThan(0);
  });

  it("should have sync tables defined", () => {
    expect(pack.syncTables).to.be.an("array");
    expect(pack.syncTables.length).to.be.greaterThan(0);
  });

  it("should have expected formula names", () => {
    const formulaNames = pack.formulas.map((f: coda.Formula) => f.name);
    const expectedFormulas = [
      "AnalyzeRanges",
      "AnalyzeTimeField",
      "CalculateAverage",
      "CalculateStats",
      "CountFieldValues",
      "AvailableServices",
      "GetFeatureLayers",
      "GetFieldValues",
      "GetRecordCount",
      "InspectService",
      "ListFeatureLayers",
      "FindNearest",
      "QueryFeatures",
      "SpatialQuery",
      "GetParcels",
      "LookupParcelByAddress",
      "LookupParcelByAPN",
      "LookupParcelByOwner",
      "GetServiceFeatures",
      "IncrementalServiceFeatures",
    ];
    expectedFormulas.forEach((name: string) => {
      expect(formulaNames).to.include(name, `Formula ${name} should exist`);
    });
  });

  it("should have expected sync table names", () => {
    const syncTableNames = pack.syncTables.map((st: coda.SyncTable) => st.name);
    const expectedSyncTables = [
      "AllGisServices",
      "GisRestServicesDirectory",
      "GisFeatureLayerFeatureAttributes",
      "GisFeatureLayerFeatureGeometry",
      "GisFeatureLayerFeatures",
      "GisFeatureLayerFields",
      "GisFeatureLayers",
      "GisRestServicesAggregator",
      "ListAllArcGISServices",
    ];
    expectedSyncTables.forEach((name: string) => {
      expect(syncTableNames).to.include(
        name,
        `Sync table ${name} should exist`,
      );
    });
  });

  it("all formulas should have required properties", () => {
    pack.formulas.forEach((formula: coda.Formula) => {
      expect(formula.name).to.be.a("string").and.not.empty;
      expect(formula.description).to.be.a("string").and.not.empty;
      expect(formula.parameters).to.be.an("array");
      expect(formula.execute).to.be.a("function");
    });
  });

  it("all sync tables should have required properties", () => {
    pack.syncTables.forEach((syncTable: coda.SyncTable) => {
      expect(syncTable.name).to.be.a("string").and.not.empty;
      expect(syncTable.description).to.be.a("string").and.not.empty;
      expect(syncTable.schema).to.be.an("object");
    });
  });
});

describe("Formula structure", () => {
  it("all formula parameters should have names and descriptions", () => {
    pack.formulas.forEach((formula: coda.Formula) => {
      formula.parameters.forEach(
        (param: coda.ParamDef<coda.ParameterTypeMap[coda.ParameterType]>) => {
          expect(param.name, `Param in formula ${formula.name}`).to.be.a(
            "string",
          ).and.not.empty;
          expect(
            param.description,
            `Param ${param.name} in formula ${formula.name}`,
          ).to.be.a("string").and.not.empty;
        },
      );
    });
  });
});

// Ensure all of the formula examples produce the correct output.
describe("Examples", () => {
  for (const formula of pack.formulas) {
    describe(formula.name, () => {
      if (formula.examples && formula.examples.length > 0) {
        for (let i = 0; i < formula.examples.length; i++) {
          const example = formula.examples[i];
          it(`Example ${i}`, async () => {
            const result = await executeFormulaFromPackDef(
              pack,
              formula.name,
              example.params as coda.PackFormulaValue[],
            );
            if (typeof example.result === "object") {
              expect(result).to.deep.equal(example.result);
            } else {
              expect(result).to.equal(example.result);
            }
          });
        }
      } else {
        it("No examples defined", () => {
          // Acknowledge that no examples are defined for this formula
          expect(true).to.be.true;
        });
      }
    });
  }
});

describe("QueryFeatures behavior", () => {
  afterEach(() => {
    sinon.restore();
  });

  it("rejects a blank service name before fetching", async () => {
    const context = newMockExecutionContext();
    const fetchStub = context.fetcher.fetch as sinon.SinonStub;

    try {
      await executeFormulaFromPackDef(
        pack,
        "QueryFeatures",
        ["   ", "OBJECTID", "1=1", 10],
        context,
      );
      expect.fail("Expected an error to be thrown");
    } catch (error) {
      expect((error as Error).message).to.include("Service name is required.");
    }

    expect(fetchStub.callCount).to.equal(0);
  });

  it("preserves ArcGIS user-visible errors instead of replacing them", async () => {
    const context = newMockExecutionContext();
    const fetchStub = context.fetcher.fetch as sinon.SinonStub;
    fetchStub.resolves(
      newJsonFetchResponse({
        error: {
          code: 400,
          message: "Invalid query syntax",
        },
      }),
    );

    try {
      await executeFormulaFromPackDef(
        pack,
        "QueryFeatures",
        ["https://example.com/FeatureServer/0", "OBJECTID", "bad sql", 10],
        context,
      );
      expect.fail("Expected an error to be thrown");
    } catch (error) {
      expect((error as Error).message).to.include("Invalid query syntax");
      expect((error as Error).message).to.not.include(
        "Failed to execute QueryFeatures.",
      );
    }
  });
});

describe("Optional parameter behavior", () => {
  afterEach(() => {
    sinon.restore();
  });

  it("allows GetRecordCount to omit whereClause", async () => {
    const context = newMockExecutionContext();
    const fetchStub = context.fetcher.fetch as sinon.SinonStub;
    fetchStub.resolves(newJsonFetchResponse({count: 12}));

    const result = await executeFormulaFromPackDef(
      pack,
      "GetRecordCount",
      ["https://example.com/FeatureServer/0"],
      context,
    );

    expect(result).to.equal(12);
    expect(fetchStub.callCount).to.equal(1);
    expect(fetchStub.firstCall.args[0].url).to.include("where=1%3D1");
  });

  it("allows SyncListAllArcGISServices to omit serviceType", async () => {
    const context = newMockSyncExecutionContext();
    const fetchStub = context.fetcher.fetch as sinon.SinonStub;
    fetchStub.resolves(
      newJsonFetchResponse({
        services: [
          {
            name: "Parcels",
            type: "FeatureServer",
            url: "https://example.com/arcgis/rest/services/Parcels/FeatureServer",
          },
        ],
      }),
    );

    const result = await executeSyncFormulaFromPackDef(
      pack,
      "ListAllArcGISServices",
      ["https://example.com/arcgis/rest/services"],
      context,
    );

    expect(result).to.have.length(1);
    expect(result[0].SERVICENAME).to.equal("Parcels");
  });
});
