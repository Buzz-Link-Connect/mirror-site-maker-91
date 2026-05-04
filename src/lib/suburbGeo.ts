// Approximate centroid lat/lng for each suburb we service.
// Used in per-suburb LocalBusiness/Plumber JSON-LD (geo + GeoCircle service area).
// Coordinates are rounded to 4 decimal places (~11m precision) — accurate
// enough for "areaServed" geo signals without implying a fake street address.

export type Geo = { lat: number; lng: number };

export const SUBURB_GEO: Record<string, Geo> = {
  // Whitehorse
  "Forest Hill":   { lat: -37.8330, lng: 145.1730 },
  "Box Hill":      { lat: -37.8197, lng: 145.1219 },
  "Blackburn":     { lat: -37.8197, lng: 145.1530 },
  "Mitcham":       { lat: -37.8166, lng: 145.1916 },
  "Nunawading":    { lat: -37.8200, lng: 145.1770 },
  "Vermont":       { lat: -37.8364, lng: 145.1968 },
  "Burwood":       { lat: -37.8514, lng: 145.1129 },
  "Burwood East":  { lat: -37.8511, lng: 145.1543 },
  "Surrey Hills":  { lat: -37.8230, lng: 145.0980 },
  // Manningham
  "Doncaster":     { lat: -37.7869, lng: 145.1247 },
  "Donvale":       { lat: -37.7886, lng: 145.1789 },
  "Templestowe":   { lat: -37.7556, lng: 145.1326 },
  "Bulleen":       { lat: -37.7689, lng: 145.0877 },
  "Park Orchards": { lat: -37.7705, lng: 145.2117 },
  "Warrandyte":    { lat: -37.7406, lng: 145.2236 },
  // Maroondah
  "Ringwood":      { lat: -37.8147, lng: 145.2295 },
  "Croydon":       { lat: -37.7989, lng: 145.2792 },
  // Boroondara
  "Camberwell":    { lat: -37.8266, lng: 145.0594 },
  "Hawthorn":      { lat: -37.8222, lng: 145.0353 },
  "Kew":           { lat: -37.8060, lng: 145.0309 },
  "Canterbury":    { lat: -37.8233, lng: 145.0770 },
  "Balwyn":        { lat: -37.8086, lng: 145.0822 },
  "Ashburton":     { lat: -37.8624, lng: 145.0808 },
  // Knox
  "Wantirna":      { lat: -37.8478, lng: 145.2306 },
  "Boronia":       { lat: -37.8617, lng: 145.2829 },
  "Bayswater":     { lat: -37.8425, lng: 145.2682 },
  "Knoxfield":     { lat: -37.8786, lng: 145.2487 },
  "Ferntree Gully":{ lat: -37.8847, lng: 145.2906 },
  "Rowville":      { lat: -37.9258, lng: 145.2378 },
  "Scoresby":      { lat: -37.8989, lng: 145.2378 },
  // Monash
  "Glen Waverley": { lat: -37.8786, lng: 145.1633 },
  "Mount Waverley":{ lat: -37.8736, lng: 145.1297 },
  "Wheelers Hill": { lat: -37.9069, lng: 145.1842 },
  "Mulgrave":      { lat: -37.9258, lng: 145.1742 },
  "Clayton":       { lat: -37.9242, lng: 145.1213 },
  "Notting Hill":  { lat: -37.9036, lng: 145.1342 },
  "Oakleigh":      { lat: -37.9006, lng: 145.0892 },
  "Chadstone":     { lat: -37.8869, lng: 145.0822 },
  "Ashwood":       { lat: -37.8678, lng: 145.1050 },
  // Glen Eira / Stonnington
  "Carnegie":      { lat: -37.8881, lng: 145.0589 },
  "Murrumbeena":   { lat: -37.8911, lng: 145.0656 },
  "Hughesdale":    { lat: -37.8950, lng: 145.0739 },
};
