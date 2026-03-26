import { inspect } from 'util';

interface MapServerResponse {
  features: Array<{
    attributes: Record<string, unknown>;
    geometry: {
      x: number;
      y: number;
    };
  }>;
}

function formatValue(value: unknown): string {
  return typeof value === 'string' ? value : inspect(value, { depth: null, colors: false });
}

function logInfo(...values: unknown[]): void {
  process.stdout.write(`${values.map(formatValue).join(' ')}\n`);
}

function logError(...values: unknown[]): void {
  process.stderr.write(`${values.map(formatValue).join(' ')}\n`);
}

async function queryKingCountyMapServer(layerId: number = 0) {
  // Base URL for the MapServer
  const baseUrl = 'https://gisdata.kingcounty.gov/arcgis/rest/services/OpenDataPortal/property___base/MapServer';
  
  // Query parameters
  const params = new URLSearchParams({
    f: 'json',                    // Return format
    where: '1=1',                 // Query all features
    outFields: '*',               // Return all fields
    returnGeometry: 'true',       // Include geometry in response
    geometryPrecision: '3',       // Decimal precision for coordinates
    maxRecordCount: '1000'        // Maximum records to return
  });

  try {
    const response = await fetch(`${baseUrl}/${layerId}/query?${params}`);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data: MapServerResponse = await response.json();
    return data;

  } catch (error: unknown) {
    logError('Error fetching data:', error);
    throw error;
  }
}

// Example usage
async function main() {
  try {
    // Query the sw_facilities_point layer (ID: 550)
    const result = await queryKingCountyMapServer(550);
    
    // Log the first feature if available
    if (result.features && result.features.length > 0) {
      logInfo('First feature:', result.features[0]);
      logInfo(`Total features retrieved: ${result.features.length}`);
    } else {
      logInfo('No features found');
    }

  } catch (error: unknown) {
    logError('Main error:', error);
  }
}

// Run the script
main();
