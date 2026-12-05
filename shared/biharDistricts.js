/**
 * Bihar's 38 districts with agro-climatic zones and district headquarters coordinates
 * used for Open-Meteo weather context when GPS permission is not granted.
 * Zones follow Bihar Agricultural University / ICAR agro-climatic classification:
 * - Zone I: North West Alluvial Plains
 * - Zone II: North East Alluvial Plains
 * - Zone IIIA: South East Alluvial Plains
 * - Zone IIIB: South West Alluvial Plains
 */
export const BIHAR_DISTRICTS = [
  { name: 'Araria', zone: 'Zone II (North East Alluvial)', lat: 26.15, lon: 87.52, floodProne: true },
  { name: 'Arwal', zone: 'Zone IIIB (South West Alluvial)', lat: 25.25, lon: 84.68, floodProne: false },
  { name: 'Aurangabad', zone: 'Zone IIIB (South West Alluvial)', lat: 24.75, lon: 84.37, floodProne: false },
  { name: 'Banka', zone: 'Zone IIIA (South East Alluvial)', lat: 24.89, lon: 86.92, floodProne: false },
  { name: 'Begusarai', zone: 'Zone I (North West Alluvial)', lat: 25.42, lon: 86.13, floodProne: true },
  { name: 'Bhagalpur', zone: 'Zone IIIA (South East Alluvial)', lat: 25.24, lon: 86.98, floodProne: true },
  { name: 'Bhojpur', zone: 'Zone IIIB (South West Alluvial)', lat: 25.56, lon: 84.66, floodProne: true },
  { name: 'Buxar', zone: 'Zone IIIB (South West Alluvial)', lat: 25.56, lon: 83.98, floodProne: true },
  { name: 'Darbhanga', zone: 'Zone I (North West Alluvial)', lat: 26.15, lon: 85.89, floodProne: true },
  { name: 'East Champaran (Motihari)', zone: 'Zone I (North West Alluvial)', lat: 26.65, lon: 84.92, floodProne: true },
  { name: 'Gaya', zone: 'Zone IIIB (South West Alluvial)', lat: 24.80, lon: 85.00, floodProne: false },
  { name: 'Gopalganj', zone: 'Zone I (North West Alluvial)', lat: 26.47, lon: 84.44, floodProne: true },
  { name: 'Jamui', zone: 'Zone IIIA (South East Alluvial)', lat: 24.92, lon: 86.22, floodProne: false },
  { name: 'Jehanabad', zone: 'Zone IIIB (South West Alluvial)', lat: 25.21, lon: 84.99, floodProne: false },
  { name: 'Kaimur (Bhabua)', zone: 'Zone IIIB (South West Alluvial)', lat: 25.04, lon: 83.61, floodProne: false },
  { name: 'Katihar', zone: 'Zone II (North East Alluvial)', lat: 25.54, lon: 87.58, floodProne: true },
  { name: 'Khagaria', zone: 'Zone II (North East Alluvial)', lat: 25.50, lon: 86.47, floodProne: true },
  { name: 'Kishanganj', zone: 'Zone II (North East Alluvial)', lat: 26.10, lon: 87.95, floodProne: true },
  { name: 'Lakhisarai', zone: 'Zone IIIA (South East Alluvial)', lat: 25.17, lon: 86.09, floodProne: true },
  { name: 'Madhepura', zone: 'Zone II (North East Alluvial)', lat: 25.92, lon: 86.79, floodProne: true },
  { name: 'Madhubani', zone: 'Zone I (North West Alluvial)', lat: 26.35, lon: 86.07, floodProne: true },
  { name: 'Munger', zone: 'Zone IIIA (South East Alluvial)', lat: 25.37, lon: 86.47, floodProne: true },
  { name: 'Muzaffarpur', zone: 'Zone I (North West Alluvial)', lat: 26.12, lon: 85.39, floodProne: true },
  { name: 'Nalanda', zone: 'Zone IIIB (South West Alluvial)', lat: 25.13, lon: 85.44, floodProne: false },
  { name: 'Nawada', zone: 'Zone IIIB (South West Alluvial)', lat: 24.88, lon: 85.54, floodProne: false },
  { name: 'Patna', zone: 'Zone IIIB (South West Alluvial)', lat: 25.61, lon: 85.14, floodProne: true },
  { name: 'Purnia', zone: 'Zone II (North East Alluvial)', lat: 25.78, lon: 87.47, floodProne: true },
  { name: 'Rohtas', zone: 'Zone IIIB (South West Alluvial)', lat: 24.95, lon: 84.02, floodProne: false },
  { name: 'Saharsa', zone: 'Zone II (North East Alluvial)', lat: 25.88, lon: 86.59, floodProne: true },
  { name: 'Samastipur', zone: 'Zone I (North West Alluvial)', lat: 25.86, lon: 85.78, floodProne: true },
  { name: 'Saran (Chhapra)', zone: 'Zone I (North West Alluvial)', lat: 25.78, lon: 84.73, floodProne: true },
  { name: 'Sheikhpura', zone: 'Zone IIIA (South East Alluvial)', lat: 25.14, lon: 85.85, floodProne: false },
  { name: 'Sheohar', zone: 'Zone I (North West Alluvial)', lat: 26.52, lon: 85.29, floodProne: true },
  { name: 'Sitamarhi', zone: 'Zone I (North West Alluvial)', lat: 26.59, lon: 85.49, floodProne: true },
  { name: 'Siwan', zone: 'Zone I (North West Alluvial)', lat: 26.22, lon: 84.36, floodProne: true },
  { name: 'Supaul', zone: 'Zone II (North East Alluvial)', lat: 26.12, lon: 86.60, floodProne: true },
  { name: 'Vaishali', zone: 'Zone I (North West Alluvial)', lat: 25.99, lon: 85.13, floodProne: true },
  { name: 'West Champaran (Bettiah)', zone: 'Zone I (North West Alluvial)', lat: 26.80, lon: 84.50, floodProne: true },
];

export function findDistrict(name) {
  if (!name) return null;
  const normalized = String(name).trim().toLowerCase();
  return (
    BIHAR_DISTRICTS.find((d) => d.name.toLowerCase() === normalized) ||
    BIHAR_DISTRICTS.find((d) => d.name.toLowerCase().includes(normalized)) ||
    null
  );
}
