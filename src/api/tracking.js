/**
 * Mock API handler for delivery tracking.
 * In production, replace with real database queries.
 */

// Simulated waypoints — store to customer route
const SIMULATED_ROUTE = [
  { lat: 12.9716, lng: 77.5946 },
  { lat: 12.9725, lng: 77.5960 },
  { lat: 12.9738, lng: 77.5975 },
  { lat: 12.9750, lng: 77.5990 },
  { lat: 12.9762, lng: 77.6005 },
  { lat: 12.9775, lng: 77.6018 },
  { lat: 12.9788, lng: 77.6030 },
  { lat: 12.9800, lng: 77.6042 },
  { lat: 12.9812, lng: 77.6055 },
  { lat: 12.9825, lng: 77.6068 },
];

let currentWaypointIndex = 0;

/**
 * Simulates GET /api/orders/:orderId/tracking
 * Returns mock tracking data with progressive position updates.
 */
export function fetchTrackingData(orderId) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const waypoint = SIMULATED_ROUTE[currentWaypointIndex];
      const etaMinutes = Math.max(0, 15 - currentWaypointIndex * 1.5);
      const distanceKm = parseFloat((etaMinutes * 0.33).toFixed(2));

      let status = 'en_route';
      if (etaMinutes <= 3) status = 'arriving';
      if (currentWaypointIndex >= SIMULATED_ROUTE.length - 1) status = 'delivered';

      const data = {
        lat: waypoint.lat,
        lng: waypoint.lng,
        etaMinutes: Math.round(etaMinutes),
        distanceKm,
        status,
        partnerName: 'Rajan K.',
        partnerPhone: '9876543210',
        vehicleNumber: 'TN 33 AB 1234',
        rating: 4.8,
        lastUpdated: new Date().toISOString(),
      };

      // Advance to next waypoint for next poll
      currentWaypointIndex =
        (currentWaypointIndex + 1) % SIMULATED_ROUTE.length;

      resolve(data);
    }, 300); // Simulate 300ms network latency
  });
}

/**
 * Reset simulation to start (useful for demo restarts).
 */
export function resetSimulation() {
  currentWaypointIndex = 0;
}
