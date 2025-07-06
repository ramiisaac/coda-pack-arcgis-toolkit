import * as coda from "@codahq/packs-sdk";

export class CodaUserVisibleError extends coda.UserVisibleError {
  constructor(message: string) {
    super(message);
    this.name = "CodaUserVisibleError";
  }
}
