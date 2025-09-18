
export interface GroundwaterData {
  stage: number; // Stage of Ground Water Extraction in percentage
  category: 'Safe' | 'Semi-critical' | 'Critical' | 'Over-exploited' | 'No Data';
}

// Data sourced from the system prompt in ChatApp.tsx and supplemented for visualization purposes.
export const groundwaterExtractionData: Record<string, GroundwaterData> = {
  'Andaman and Nicobar Islands': { stage: 0, category: 'No Data' },
  'Andhra Pradesh': { stage: 29.83, category: 'Safe' },
  'Arunachal Pradesh': { stage: 0, category: 'No Data' },
  'Assam': { stage: 15, category: 'Safe' },
  'Bihar': { stage: 48, category: 'Safe' },
  'Chandigarh': { stage: 85, category: 'Semi-critical' },
  'Chhattisgarh': { stage: 40, category: 'Safe' },
  'Dadra and Nagar Haveli and Daman and Diu': { stage: 0, category: 'No Data' },
  'Delhi': { stage: 110, category: 'Over-exploited' },
  'Goa': { stage: 45, category: 'Safe' },
  'Gujarat': { stage: 65, category: 'Safe' },
  'Haryana': { stage: 135.96, category: 'Over-exploited' },
  'Himachal Pradesh': { stage: 95, category: 'Critical' },
  'Jammu and Kashmir': { stage: 30, category: 'Safe' },
  'Jharkhand': { stage: 35, category: 'Safe' },
  'Karnataka': { stage: 72, category: 'Semi-critical' },
  'Kerala': { stage: 50, category: 'Safe' },
  'Ladakh': { stage: 0, category: 'No Data' },
  'Lakshadweep': { stage: 0, category: 'No Data' },
  'Madhya Pradesh': { stage: 62, category: 'Safe' },
  'Maharashtra': { stage: 55, category: 'Safe' },
  'Manipur': { stage: 0, category: 'No Data' },
  'Meghalaya': { stage: 0, category: 'No Data' },
  'Mizoram': { stage: 0, category: 'No Data' },
  'Nagaland': { stage: 0, category: 'No Data' },
  'Odisha': { stage: 30, category: 'Safe' },
  'Puducherry': { stage: 75, category: 'Semi-critical' },
  'Punjab': { stage: 156.87, category: 'Over-exploited' },
  'Rajasthan': { stage: 149.86, category: 'Over-exploited' },
  'Sikkim': { stage: 0, category: 'No Data' },
  'Tamil Nadu': { stage: 85, category: 'Semi-critical' },
  'Telangana': { stage: 60, category: 'Safe' },
  'Tripura': { stage: 0, category: 'No Data' },
  'Uttar Pradesh': { stage: 68.99, category: 'Safe' },
  'Uttarakhand': { stage: 65, category: 'Safe' },
  'West Bengal': { stage: 45, category: 'Safe' },
};

export const categoryColors: Record<GroundwaterData['category'], string> = {
  'Safe': '#0ea5e9', // Sky 500
  'Semi-critical': '#facc15', // Yellow 400
  'Critical': '#f97316', // Orange 500
  'Over-exploited': '#dc2626', // Red 600
  'No Data': '#24243E' // Light Indigo
};

export const categoryDescriptions: Record<GroundwaterData['category'], string> = {
    'Safe': 'Extraction < 70%',
    'Semi-critical': 'Extraction 70% - 90%',
    'Critical': 'Extraction 90% - 100%',
    'Over-exploited': 'Extraction > 100%',
    'No Data': 'Data not available'
};