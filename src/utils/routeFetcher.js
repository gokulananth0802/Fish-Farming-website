/**
 * OSRM Road Route Fetcher
 * Fetches real road-following routes using the free OSRM public API.
 * No API key required.
 */

// ── Cache ────────────────────────────────────────────────
let lastRoute = { key: null, data: null, timestamp: 0 };
const CACHE_TTL_MS = 15000; // 15 seconds
const FETCH_TIMEOUT_MS = 5000; // 5 second timeout

function roundTo4(n) {
  return Math.round(n * 10000) / 10000;
}

/**
 * Fetch a road-following route between two GPS coordinates.
 * Uses OSRM driving profile — accurate for Indian roads.
 *
 * @param {number} startLat
 * @param {number} startLng
 * @param {number} endLat
 * @param {number} endLng
 * @returns {Promise<{ routeCoords: [number,number][], distanceKm: string, durationMinutes: number } | null>}
 */
export async function fetchRoadRoute(startLat, startLng, endLat, endLng) {
  // Build cache key (rounded to 4 decimal places)
  const key = `${roundTo4(startLat)},${roundTo4(startLng)}-${roundTo4(endLat)},${roundTo4(endLng)}`;

  // Return cached result if still fresh
  const now = Date.now();
  if (lastRoute.key === key && now - lastRoute.timestamp < CACHE_TTL_MS) {
    return lastRoute.data;
  }

  try {
    // OSRM takes coordinates as LONGITUDE,LATITUDE order
    const url = `https://router.project-osrm.org/route/v1/driving/${startLng},${startLat};${endLng},${endLat}?overview=full&geometries=geojson`;

    // Add timeout to prevent hanging when API is down
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);

    const response = await fetch(url, { signal: controller.signal });
    clearTimeout(timeoutId);

    if (!response.ok) return null;

    const data = await response.json();
    if (!data.routes || data.routes.length === 0) return null;

    const route = data.routes[0];
    const coords = route.geometry.coordinates; // [lng, lat] pairs
    const distanceMetres = route.distance;
    const durationSeconds = route.duration;

    // Convert from OSRM [lng, lat] to Leaflet [lat, lng]
    const leafletCoords = coords.map((c) => [c[1], c[0]]);

    const result = {
      routeCoords: leafletCoords,
      distanceKm: (distanceMetres / 1000).toFixed(2),
      durationMinutes: Math.ceil(durationSeconds / 60),
    };

    // Cache the result
    lastRoute = { key, data: result, timestamp: now };

    console.log(`[OSRM] ✅ Road route fetched: ${leafletCoords.length} coords, ${result.distanceKm}km, ${result.durationMinutes}min`);
    return result;
  } catch (err) {
    // Silently fail — caller will fall back to straight line
    console.warn('[OSRM] ⚠️ Route fetch failed (falling back to straight line):', err.name === 'AbortError' ? 'Timeout' : err.message);
    return null;
  }
}
