/** @typedef {[[number, number], [number, number]]} Bounds  // [[ouest, sud], [est, nord]] */

/** @type {Bounds} */
export const EUROPE_BOUNDS = [[-12, 34], [32, 62]];

/** @type {Bounds} — à utiliser plus tard quand tu passes sur la France seule */
export const FRANCE_BOUNDS = [[-5.5, 41], [10, 51.5]];

// Remplace par ton URL de fond de carte si tu en utilises une autre
export const BASEMAP = 'https://tiles.openfreemap.org/styles/positron';

export const YEARS = [2025, 2024, 2023];

// Seuils de couleur NO₂ en µg/m³ (valeurs croissantes obligatoires)
export const NO2 = {
  unit: 'µg/m³',
  stops: [
    { value: 0, color: '#ffffcc' },
    { value: 10, color: '#ffeda0' },
    { value: 20, color: '#feb24c' },
    { value: 30, color: '#f03b20' },
    { value: 40, color: '#bd0026' },
    { value: 60, color: '#660050' },
  ],
};

// Expression MapLibre : couleur interpolée à partir de la propriété `no2` de chaque feature
export const NO2_COLOR = [
  'interpolate',
  ['linear'],
  ['get', 'no2'],
  ...NO2.stops.flatMap((s) => [s.value, s.color]),
];