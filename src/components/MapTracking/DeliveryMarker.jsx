import { Marker, Popup, Polyline, useMap } from 'react-leaflet';
import L from 'leaflet';
import { useEffect, useRef, useState, useMemo } from 'react';
import { fetchRoadRoute } from '../../utils/routeFetcher';
import { getFallbackRouteSegments, FALLBACK_FULL_ROUTE } from './fallbackRoute';

// ── Custom Emoji Icons ──────────────────────────────────

function createEmojiIcon(emoji, size = 32) {
  return L.divIcon({
    html: `<span style="font-size:${size}px;line-height:1;filter:drop-shadow(0 2px 4px rgba(0,0,0,0.4))">${emoji}</span>`,
    className: 'emoji-marker',
    iconSize: [size, size],
    iconAnchor: [size / 2, size],
    popupAnchor: [0, -size],
  });
}

/**
 * Create a rotating delivery partner icon with Swiggy-style design.
 * Uses a CSS-animated scooter icon with bearing rotation.
 */
function createPartnerIcon(bearing = 0) {
  return L.divIcon({
    html: `
      <div class="partner-marker-wrapper" style="transform: rotate(${bearing}deg)">
        <div class="partner-marker-pulse"></div>
        <div class="partner-marker-icon">🛵</div>
      </div>
    `,
    className: 'partner-marker-container',
    iconSize: [52, 52],
    iconAnchor: [26, 26],
    popupAnchor: [0, -30],
  });
}

const customerIcon = createEmojiIcon('📍', 34);
const storeIcon = createEmojiIcon('🏪', 30);

// ── Smooth Map Follow ───────────────────────────────────

function SmoothMapFollow({ position, enabled }) {
  const map = useMap();
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (!enabled || !position) return;

    if (isFirstRender.current) {
      isFirstRender.current = false;
      return; // Don't pan on first render — FitBounds handles that
    }

    // Gently pan to keep the rider centered-ish (don't snap, smooth pan)
    map.panTo([position.lat, position.lng], {
      animate: true,
      duration: 0.3,
      easeLinearity: 0.5,
      noMoveStart: true,
    });
  }, [position?.lat, position?.lng]);

  return null;
}

// ── Component ───────────────────────────────────────────

export default function DeliveryMarker({
  partnerPosition,
  customerPosition,
  storePosition,
  partnerName,
  bearing = 0,
  followRider = false,
}) {
  const partnerMarkerRef = useRef(null);
  const prevBearingRef = useRef(bearing);
  const [storeToPartnerRoute, setStoreToPartnerRoute] = useState([]);
  const [partnerToCustomerRoute, setPartnerToCustomerRoute] = useState([]);
  const routeFetchTimeoutRef = useRef(null);
  const lastRouteFetchRef = useRef({ lat: 0, lng: 0 });

  // Extract primitives
  const pLat = partnerPosition?.lat;
  const pLng = partnerPosition?.lng;
  const cLat = customerPosition?.lat;
  const cLng = customerPosition?.lng;
  const sLat = storePosition?.lat;
  const sLng = storePosition?.lng;

  // Create a partner icon that rotates with bearing
  const partnerIcon = useMemo(() => {
    return createPartnerIcon(bearing);
  }, [Math.round(bearing / 5) * 5]); // Update only every 5° to avoid excessive re-renders

  // ── Smoothly animate marker position ──
  useEffect(() => {
    if (partnerMarkerRef.current && pLat != null && pLng != null) {
      partnerMarkerRef.current.setLatLng([pLat, pLng]);
    }
  }, [pLat, pLng]);

  // ── Update icon when bearing changes ──
  useEffect(() => {
    if (partnerMarkerRef.current) {
      partnerMarkerRef.current.setIcon(partnerIcon);
    }
    prevBearingRef.current = bearing;
  }, [partnerIcon, bearing]);

  // ── Fetch/compute route segments (throttled for smooth animation) ──
  useEffect(() => {
    if (pLat == null || cLat == null || sLat == null) return;

    // Throttle route computation: only recalculate when partner moves > ~50m
    const lastFetch = lastRouteFetchRef.current;
    const dLat = Math.abs(pLat - lastFetch.lat);
    const dLng = Math.abs(pLng - lastFetch.lng);
    const movedEnough = dLat > 0.0005 || dLng > 0.0005; // ~50m

    if (!movedEnough && storeToPartnerRoute.length > 0) return;
    lastRouteFetchRef.current = { lat: pLat, lng: pLng };

    // Use fallback route segments for instant computation (no API delay)
    const { completed, remaining } = getFallbackRouteSegments(pLat, pLng);

    // Inject partner's actual position into the segments for precision
    const completedWithPartner = [...completed];
    const lastCompleted = completedWithPartner[completedWithPartner.length - 1];
    if (lastCompleted && (lastCompleted[0] !== pLat || lastCompleted[1] !== pLng)) {
      completedWithPartner.push([pLat, pLng]);
    }

    const remainingWithPartner = [[pLat, pLng], ...remaining.slice(1)];

    setStoreToPartnerRoute(completedWithPartner);
    setPartnerToCustomerRoute(remainingWithPartner);
  }, [pLat, pLng, cLat, cLng, sLat, sLng]);

  if (!partnerPosition || !customerPosition || !storePosition) return null;

  const partnerLatLng = [pLat, pLng];
  const customerLatLng = [cLat, cLng];
  const storeLatLng = [sLat, sLng];

  return (
    <>
      {/* Customer Marker */}
      <Marker position={customerLatLng} icon={customerIcon}>
        <Popup>
          <strong>📍 Your Delivery Address</strong>
        </Popup>
      </Marker>

      {/* Store Marker */}
      <Marker position={storeLatLng} icon={storeIcon}>
        <Popup>
          <strong>🏪 SSRJ Farms — Our Store</strong>
        </Popup>
      </Marker>

      {/* Delivery Partner Marker (rotated by bearing) */}
      <Marker
        position={partnerLatLng}
        icon={partnerIcon}
        ref={partnerMarkerRef}
      >
        <Popup>
          <strong>🛵 {partnerName || 'Delivery Partner'}</strong>
          <br />
          is on the way!
        </Popup>
      </Marker>

      {/* Completed Route: Store → Partner (grey, already travelled) */}
      {storeToPartnerRoute.length > 1 && (
        <Polyline
          positions={storeToPartnerRoute}
          pathOptions={{
            color: '#64748b',
            weight: 4,
            opacity: 0.5,
            lineCap: 'round',
            lineJoin: 'round',
            dashArray: '8 6',
          }}
        />
      )}

      {/* Remaining Route: Partner → Customer (orange, animated, Swiggy-style) */}
      {partnerToCustomerRoute.length > 1 && (
        <Polyline
          positions={partnerToCustomerRoute}
          pathOptions={{
            color: '#f97316',
            weight: 6,
            opacity: 1,
            lineCap: 'round',
            lineJoin: 'round',
          }}
        />
      )}

      {/* Orange glow effect (wider, semi-transparent duplicate) */}
      {partnerToCustomerRoute.length > 1 && (
        <Polyline
          positions={partnerToCustomerRoute}
          pathOptions={{
            color: '#f97316',
            weight: 12,
            opacity: 0.2,
            lineCap: 'round',
            lineJoin: 'round',
          }}
        />
      )}

      {/* Follow rider */}
      <SmoothMapFollow position={partnerPosition} enabled={followRider} />
    </>
  );
}
