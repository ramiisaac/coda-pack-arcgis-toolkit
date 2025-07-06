import * as coda from "@codahq/packs-sdk";

export async function getFeatureLayers(context: coda.ExecutionContext) {
  const executor = new GetFeatureLayers();
  return executor.execute(context);
}
