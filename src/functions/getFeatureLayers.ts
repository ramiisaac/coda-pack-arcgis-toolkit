import * as coda from "@codahq/packs-sdk";

export async function getFeatureLayers(context: coda.ExecutionContext) {
  let executor = new GetFeatureLayers();
  return executor.execute(context);
}
