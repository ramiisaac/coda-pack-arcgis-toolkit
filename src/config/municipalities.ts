export interface MunicipalityConfig {
  name: string;
  baseUrl: string;
  parcelLayer: string;
  parcelIdField: string;
  addressField: string;
  ownerField: string;
  valueField: string;
  acresField: string;
  zoningField: string;
  saleDateField?: string;
}

export const municipalities: { [key: string]: MunicipalityConfig } = {
  kingCounty: {
    name: 'King County',
    baseUrl: 'https://gis.kingcounty.gov/arcgis/rest/services',
    parcelLayer: 'Parcels/FeatureServer/0',
    parcelIdField: 'PARCEL_ID',
    addressField: 'ADDRESS',
    ownerField: 'OWNER_NAME',
    valueField: 'VALUE',
    acresField: 'ACRES',
    zoningField: 'ZONING',
    saleDateField: 'SALE_DATE',
  },
  snoCo: {
    name: 'Snohomish County',
    baseUrl: 'https://www.snoco.org/arcgis/rest/services',
    parcelLayer: 'Parcels/FeatureServer/0',
    parcelIdField: 'PIN',
    addressField: 'SITUS_ADDRESS',
    ownerField: 'OWNER_NAME',
    valueField: 'TAXABLE_VALUE',
    acresField: 'ACRES',
    zoningField: 'ZONING_CODE',
    saleDateField: 'SALE_DATE',
  },
  kitsapCounty: {
    name: 'Kitsap County',
    baseUrl: 'https://gis.kitsapgov.com/arcgis/rest/services',
    parcelLayer: 'Parcels/FeatureServer/0',
    parcelIdField: 'PARCEL_ID',
    addressField: 'ADDRESS',
    ownerField: 'OWNER_NAME',
    valueField: 'VALUE',
    acresField: 'ACRES',
    zoningField: 'ZONING',
    saleDateField: 'SALE_DATE',
  },
  // Add more municipalities here
};
