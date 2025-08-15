import {
  DataMapper,
  GisRestServiceAggregator,
  ServiceDetails,
} from "../types/schemas";
import {ArcGISHelper} from "./arcgis";

export class GisRestServiceAggregatorMapper
  implements
    DataMapper<
      [
        string,
        ServiceDetails,
        Record<string, unknown>,
        number,
        number,
        string[],
      ],
      GisRestServiceAggregator
    >
{
  map([
    serviceUrl,
    serviceDetails,
    additionalDetails,
    totalServiceCount,
    activeServiceCount,
    serviceTypeList,
  ]: [
    string,
    ServiceDetails,
    Record<string, unknown>,
    number,
    number,
    string[],
  ]): GisRestServiceAggregator {
    let lastUpdated = new Date().toISOString();
    let {
      name: serviceName,
      type: serviceType,
      provider = "",
      description = "",
      status = "unknown",
      tags = [],
      metadata = {},
      authenticationMode = "",
      supportedAuthenticationMethods = [],
      maxRecordCount = 0,
      supportedFormats = [],
      defaultFormat = "json",
      cacheEnabled = false,
      cacheDuration = 0,
    } = {...serviceDetails, ...additionalDetails};

    let formattedUrl = `${serviceUrl}/${serviceName}/${serviceType}`;

    return {
      id: serviceName,
      name: serviceName,
      type: serviceType,
      url: formattedUrl,
      provider: String(provider),
      description: description,
      status: String(status),
      lastUpdated: lastUpdated,
      totalServices: totalServiceCount,
      activeServices: activeServiceCount,
      inactiveServices: totalServiceCount - activeServiceCount,
      serviceTypes: serviceTypeList,
      categories: [],
      tags: Array.isArray(tags) ? tags : [],
      metadata:
        typeof metadata === "string" ? metadata : JSON.stringify(metadata),
      authentication: {
        type: String(authenticationMode),
        required: ArcGISHelper.requiresAuthentication(additionalDetails),
        methods: Array.isArray(supportedAuthenticationMethods)
          ? supportedAuthenticationMethods
          : [],
      },
      usage: {
        totalRequests: 0,
        averageResponseTime: 0,
        lastAccessDate: lastUpdated,
        activeUsers: 0,
      },
      settings: {
        maxRecordCount: Number(maxRecordCount),
        supportedFormats: Array.isArray(supportedFormats)
          ? supportedFormats
          : [],
        defaultFormat: String(defaultFormat),
        cacheEnabled: Boolean(cacheEnabled),
        cacheDuration: Number(cacheDuration),
      },
      contact: {
        name: "",
        email: "",
        phone: "",
        organization: "",
      },
    };
  }
}
