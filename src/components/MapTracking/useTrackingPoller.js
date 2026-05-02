import { useState, useEffect, useRef, useCallback } from 'react';
import { POLL_INTERVAL_MS, STORE_LOCATION } from './mapConfig';
import { fetchTrackingData } from '../../api/tracking';
import { fetchRoadRoute } from '../../utils/routeFetcher';
import { calculateETA } from './etaCalculator';
import { FALLBACK_FULL_ROUTE } from './fallbackRoute';

// Default customer location
const DEFAULT_CUSTOMER = { lat: 12.9825, lng: 77.6068 };

// ── Animation Configuration ─────────────────────────────
const ANIMATION_INTERVAL_MS = 80;   // ~12 fps — smooth but lightweight
const MICRO_STEPS_PER_SEGMENT = 40; // subdivisions between each waypoint
const TOTAL_JOURNEY_SECONDS = 60;   // full journey takes ~60s in demo

/**
 * Calculate bearing (compass heading) between two coordinates.
 * Returns degrees 0-360 where 0=North, 90=East.
 */
function calculateBearing(lat1, lng1, lat2, lng2) {
  const toRad = (d) => (d * Math.PI) / 180;
  const toDeg = (r) => (r * 180) / Math.PI;

  const dLng = toRad(lng2 - lng1);
  const y = Math.sin(dLng) * Math.cos(toRad(lat2));
  const x =
    Math.cos(toRad(lat1)) * Math.sin(toRad(lat2)) -
    Math.sin(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.cos(dLng);
  const bearing = toDeg(Math.atan2(y, x));
  return (bearing + 360) % 360;
}

/**
 * Build a dense array of micro-waypoints from the fallback road route.
 * Each original segment is subdivided into MICRO_STEPS_PER_SEGMENT points
 * to allow pixel-smooth animation at high frame-rates.
 */
function buildDenseWaypoints(routeCoords) {
  const dense = [];
  for (let i = 0; i < routeCoords.length - 1; i++) {
    const [lat1, lng1] = Array.isArray(routeCoords[i])
      ? routeCoords[i]
      : [routeCoords[i].lat, routeCoords[i].lng];
    const [lat2, lng2] = Array.isArray(routeCoords[i + 1])
      ? routeCoords[i + 1]
      : [routeCoords[i + 1].lat, routeCoords[i + 1].lng];

    for (let s = 0; s < MICRO_STEPS_PER_SEGMENT; s++) {
      const t = s / MICRO_STEPS_PER_SEGMENT;
      dense.push({
        lat: lat1 + (lat2 - lat1) * t,
        lng: lng1 + (lng2 - lng1) * t,
        bearing: calculateBearing(lat1, lng1, lat2, lng2),
      });
    }
  }
  // Push the final point
  const last = routeCoords[routeCoords.length - 1];
  const [fLat, fLng] = Array.isArray(last)
    ? last
    : [last.lat, last.lng];
  const prevBearing = dense.length > 0 ? dense[dense.length - 1].bearing : 0;
  dense.push({ lat: fLat, lng: fLng, bearing: prevBearing });

  return dense;
}

/**
 * Custom hook that polls delivery tracking data for a given order.
 * In demo/simulation mode, animates smoothly along a road route
 * with sub-second interpolation for Swiggy-style motion.
 */
export function useTrackingPoller(orderId) {
  const [trackingData, setTrackingData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isSimulating, setIsSimulating] = useState(false);

  // Refs for animation state
  const denseWaypointsRef = useRef(null);
  const animIndexRef = useRef(0);
  const animIntervalRef = useRef(null);
  const intervalRef = useRef(null);
  const mountedRef = useRef(true);

  // ── Build dense waypoints from OSRM or fallback ──
  const prefetchAndBuildRoute = useCallback(async () => {
    // Try OSRM first for a real road route
    try {
      const result = await fetchRoadRoute(
        STORE_LOCATION.lat,
        STORE_LOCATION.lng,
        DEFAULT_CUSTOMER.lat,
        DEFAULT_CUSTOMER.lng
      );

      if (result && result.routeCoords.length >= 5) {
        denseWaypointsRef.current = buildDenseWaypoints(result.routeCoords);
        console.log(
          `[Sim] ✅ Dense route built from OSRM: ${denseWaypointsRef.current.length} micro-waypoints`
        );
        return;
      }
    } catch {
      // Fall through to fallback
    }

    // Fallback: use hardcoded Bangalore road route
    denseWaypointsRef.current = buildDenseWaypoints(FALLBACK_FULL_ROUTE);
    console.log(
      `[Sim] Using fallback dense route: ${denseWaypointsRef.current.length} micro-waypoints`
    );
  }, []);

  // ── Start smooth simulation animation ──
  const startSimulation = useCallback(async () => {
    setIsSimulating(true);
    setIsLoading(false);

    await prefetchAndBuildRoute();
    const waypoints = denseWaypointsRef.current;
    if (!waypoints || waypoints.length === 0) return;

    // Set initial position
    const first = waypoints[0];
    setTrackingData({
      lat: first.lat,
      lng: first.lng,
      bearing: first.bearing,
      etaMinutes: 15,
      distanceKm: 4.95,
      status: 'en_route',
      partnerName: 'Rajan K.',
      partnerPhone: '9876543210',
      vehicleNumber: 'TN 33 AB 1234',
      rating: 4.8,
      lastUpdated: new Date().toISOString(),
    });

    // Calculate how many steps per interval to fill TOTAL_JOURNEY_SECONDS
    const totalSteps = waypoints.length;
    const totalIntervals = (TOTAL_JOURNEY_SECONDS * 1000) / ANIMATION_INTERVAL_MS;
    const stepsPerTick = Math.max(1, Math.round(totalSteps / totalIntervals));

    // Animate at high frequency
    animIntervalRef.current = setInterval(() => {
      if (!mountedRef.current) return;

      const wps = denseWaypointsRef.current;
      if (!wps) return;

      animIndexRef.current = Math.min(
        animIndexRef.current + stepsPerTick,
        wps.length - 1
      );
      const idx = animIndexRef.current;
      const wp = wps[idx];
      const progress = idx / (wps.length - 1);

      // Dynamic ETA and distance
      const etaMinutes = Math.max(0, Math.round(15 * (1 - progress)));
      const distanceKm = parseFloat((etaMinutes * 0.33).toFixed(2));

      let status = 'en_route';
      if (etaMinutes <= 2) status = 'arriving';
      if (idx >= wps.length - 1) status = 'delivered';

      setTrackingData({
        lat: wp.lat,
        lng: wp.lng,
        bearing: wp.bearing,
        etaMinutes,
        distanceKm,
        status,
        partnerName: 'Rajan K.',
        partnerPhone: '9876543210',
        vehicleNumber: 'TN 33 AB 1234',
        rating: 4.8,
        lastUpdated: new Date().toISOString(),
      });

      // Loop back when journey completes
      if (idx >= wps.length - 1) {
        animIndexRef.current = 0;
      }
    }, ANIMATION_INTERVAL_MS);
  }, [prefetchAndBuildRoute]);

  // ── Main effect: try real API then fall back to simulation ──
  useEffect(() => {
    mountedRef.current = true;

    const fetchData = async () => {
      try {
        const data = await fetchTrackingData(orderId);
        if (data) {
          setTrackingData(data);
          setError(null);
          setIsLoading(false);
          return true;
        }
        return false;
      } catch {
        setError('Unable to reach tracking server. Running in demo mode.');
        return false;
      }
    };

    fetchData().then((success) => {
      if (success) {
        intervalRef.current = setInterval(fetchData, POLL_INTERVAL_MS);
      } else {
        startSimulation();
      }
    });

    return () => {
      mountedRef.current = false;
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (animIntervalRef.current) clearInterval(animIntervalRef.current);
    };
  }, [orderId, startSimulation]);

  return {
    trackingData,
    isLoading,
    error,
    isSimulating,
  };
}
