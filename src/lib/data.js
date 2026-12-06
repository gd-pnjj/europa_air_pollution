// Données de test : un seuil de NO₂

/** @param {number} value  NO₂ en µg/m³ */
export function uniformNo2(value) {
  return {
    type: 'FeatureCollection',
    features: [
      {
        type: 'Feature',
        properties: { no2: value },
        geometry: {
          type: 'Polygon',
          coordinates: [[[-180, -85], [180, -85], [180, 85], [-180, 85], [-180, -85]]],
        },
      },
    ],
  };
}