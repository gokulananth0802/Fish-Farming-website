import { AVG_DELIVERY_SPEED_KMPH, BUFFER_MINUTES } from './mapConfig';

/**
 * Calculate ETA between two GPS coordinates using Haversine formula.
 * @param {number} partnerLat
 * @param {number} partnerLng
 * @param {number} customerLat
 * @param {number} customerLng
 * @returns {{ distanceKm: number, etaMinutes: number }}
 */
export function calculateETA(partnerLat, partnerLng, customerLat, customerLng) {
  const R = 6371; // Earth radius in km
  const toRad = (deg) => (deg * Math.PI) / 180;

  const dLat = toRad(customerLat - partnerLat);
  const dLng = toRad(customerLng - partnerLng);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(partnerLat)) *
      Math.cos(toRad(customerLat)) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distanceKm = parseFloat((R * c).toFixed(2));

  const etaMinutes = Math.round(
    (distanceKm / AVG_DELIVERY_SPEED_KMPH) * 60 + BUFFER_MINUTES
  );

  return { distanceKm, etaMinutes };
}
