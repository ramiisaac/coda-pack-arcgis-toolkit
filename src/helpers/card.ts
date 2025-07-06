import * as coda from "@codahq/packs-sdk";

export class CardBuilder {
  /**
   * Creates a card formula with strongly typed parameters and schema.
   */
  static makeObjectCard<
    P extends coda.ParamDefs,
    S extends coda.ObjectSchema<string, string>,
  >(def: coda.ObjectFormulaDef<P, S>): coda.ObjectFormulaDef<P, S> {
    const {parameters, ...rest} = def;
    return {
      ...rest,
      parameters: parameters ?? ([] as P),
    };
  }

  /**
   * Creates a card formula with a simple string result.
   */
  static makeStringCard<P extends coda.ParamDefs>(
    def: coda.StringFormulaDef<P>,
  ): coda.StringFormulaDef<P> {
    const {parameters, ...rest} = def;
    return {
      ...rest,
      parameters: parameters ?? ([] as P),
    };
  }

  /**
   * Creates a card formula with a number result.
   */
  static makeNumberCard<P extends coda.ParamDefs>(
    def: coda.NumericFormulaDef<P>,
  ): coda.NumericFormulaDef<P> {
    const {parameters, ...rest} = def;
    return {
      ...rest,
      parameters: parameters ?? ([] as P),
    };
  }

  /**
   * Creates a card formula with a boolean result.
   */
  static makeBooleanCard<P extends coda.ParamDefs>(
    def: coda.BooleanFormulaDef<P>,
  ): coda.BooleanFormulaDef<P> {
    const {parameters, ...rest} = def;
    return {
      ...rest,
      parameters: parameters ?? ([] as P),
    };
  }
}
