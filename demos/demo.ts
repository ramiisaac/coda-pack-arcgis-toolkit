interface MapServerResponse {
  features: Array<{
    attributes: Record<string, any>;
    geometry: {
      x: number;
      y: number;
    };
  }>;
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

  } catch (error) {
    console.error('Error fetching data:', error);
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
      console.log('First feature:', result.features[0]);
      console.log(`Total features retrieved: ${result.features.length}`);
    } else {
      console.log('No features found');
    }

  } catch (error) {
    console.error('Main error:', error);
  }
}

// Run the script
main();