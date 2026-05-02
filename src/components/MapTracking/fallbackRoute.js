/**
 * Fallback Road Route — Bangalore
 * Pre-traced realistic road waypoints from Store (Siddaling Circle)
 * to Customer (Commercial Street Market) following actual Bangalore roads.
 *
 * Route path: Siddaling Circle → KR Road → Cubbon Park → 
 *             Kasturba Rd → MG Road → Commercial Street
 *
 * Used when OSRM API is unavailable.
 * Coordinates in Leaflet [lat, lng] format.
 */

export const FALLBACK_FULL_ROUTE = [
  // Store — Siddaling Circle
  [12.9638, 77.5703],
  [12.9643, 77.5710],
  [12.9649, 77.5718],
  // Heading north on KR Road
  [12.9656, 77.5724],
  [12.9663, 77.5728],
  [12.9670, 77.5732],
  [12.9678, 77.5735],
  // Nearing Cubbon Park south entrance
  [12.9686, 77.5740],
  [12.9694, 77.5748],
  [12.9700, 77.5756],
  [12.9705, 77.5765],
  // Turning east through Cubbon Park area
  [12.9710, 77.5775],
  [12.9714, 77.5786],
  [12.9717, 77.5798],
  [12.9720, 77.5810],
  [12.9722, 77.5824],
  // Along Kasturba Road heading east
  [12.9724, 77.5838],
  [12.9726, 77.5852],
  [12.9728, 77.5866],
  [12.9730, 77.5880],
  [12.9733, 77.5894],
  // Approaching MG Road junction
  [12.9737, 77.5908],
  [12.9742, 77.5920],
  [12.9748, 77.5932],
  [12.9754, 77.5942],
  // Along MG Road heading northeast
  [12.9760, 77.5953],
  [12.9766, 77.5962],
  [12.9772, 77.5970],
  [12.9778, 77.5978],
  [12.9784, 77.5986],
  // Turning north towards Commercial Street
  [12.9789, 77.5994],
  [12.9794, 77.6002],
  [12.9798, 77.6010],
  [12.9802, 77.6020],
  [12.9806, 77.6030],
  // Final approach to Commercial Street
  [12.9810, 77.6038],
  [12.9814, 77.6046],
  [12.9818, 77.6054],
  [12.9822, 77.6062],
  // Customer — Commercial Street Market
  [12.9825, 77.6068],
];

/**
 * Find the closest point on the fallback route to a given position.
 * Returns the index of the closest waypoint.
 */
export function findClosestIndex(lat, lng) {
  let minDist = Infinity;
  let minIdx = 0;
  for (let i = 0; i < FALLBACK_FULL_ROUTE.length; i++) {
    const [rLat, rLng] = FALLBACK_FULL_ROUTE[i];
    const d = (rLat - lat) ** 2 + (rLng - lng) ** 2;
    if (d < minDist) {
      minDist = d;
      minIdx = i;
    }
  }
  return minIdx;
}

/**
 * Get the fallback route split at the partner's current position.
 * Returns { completed, remaining } route segments.
 */
export function getFallbackRouteSegments(partnerLat, partnerLng) {
  const idx = findClosestIndex(partnerLat, partnerLng);
  // Completed: from route start to closest point (+ partner's actual position)
  const completed = [
    ...FALLBACK_FULL_ROUTE.slice(0, idx + 1),
    [partnerLat, partnerLng],
  ];
  // Remaining: from partner's actual position to route end
  const remaining = [
    [partnerLat, partnerLng],
    ...FALLBACK_FULL_ROUTE.slice(idx + 1),
  ];
  return { completed, remaining };
}
