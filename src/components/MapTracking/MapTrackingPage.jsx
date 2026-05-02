import { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { useParams, useSearchParams, Link } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

import { TILE_URL, TILE_ATTRIBUTION, DEFAULT_ZOOM, STORE_LOCATION } from './mapConfig';
import { calculateETA } from './etaCalculator';
import { useTrackingPoller } from './useTrackingPoller';
import DeliveryMarker from './DeliveryMarker';
import StatusMiniBar from './StatusMiniBar';
import PartnerInfoCard from './PartnerInfoCard';
import './MapTracking.css';

import { ArrowLeft, Crosshair, Eye, EyeOff } from 'lucide-react';

// ── FitBounds Control ───────────────────────────────────
function FitBoundsControl({ partnerPosition, customerPosition }) {
  const map = useMap();

  useEffect(() => {
    if (!partnerPosition || !customerPosition) return;

    const bounds = L.latLngBounds(
      [partnerPosition.lat, partnerPosition.lng],
      [customerPosition.lat, customerPosition.lng]
    );

    // Also include store in bounds
    bounds.extend([STORE_LOCATION.lat, STORE_LOCATION.lng]);

    map.fitBounds(bounds, { padding: [60, 60], maxZoom: 15 });
  }, []); // Fit only on initial load

  return null;
}

// ── Recentre Button ─────────────────────────────────────
function RecentreControl({ partnerPosition, customerPosition }) {
  const map = useMap();
  const handleRecentre = useCallback(
    (e) => {
      e.stopPropagation();
      if (!partnerPosition || !customerPosition) return;

      const bounds = L.latLngBounds(
        [partnerPosition.lat, partnerPosition.lng],
        [customerPosition.lat, customerPosition.lng]
      );
      bounds.extend([STORE_LOCATION.lat, STORE_LOCATION.lng]);

      map.fitBounds(bounds, { padding: [60, 60], maxZoom: 15, duration: 1 });
    },
    [map, partnerPosition, customerPosition]
  );

  return (
    <button className="recentre-btn" onClick={handleRecentre}>
      <Crosshair size={16} /> Re-centre
    </button>
  );
}

// ── User Location Marker ────────────────────────────────
function UserLocationMarker() {
  const [position, setPosition] = useState(null);

  useEffect(() => {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setPosition([pos.coords.latitude, pos.coords.longitude]);
      },
      () => {},
      { enableHighAccuracy: true, timeout: 8000 }
    );
  }, []);

  if (!position) return null;

  const userIcon = L.divIcon({
    html: '<div class="user-dot"></div>',
    className: 'user-location-marker',
    iconSize: [16, 16],
    iconAnchor: [8, 8],
  });

  return (
    <Marker position={position} icon={userIcon}>
      <Popup><strong>📍 You are here</strong></Popup>
    </Marker>
  );
}

// ══════════════════════════════════════════════════════════
// Main Page Component
// ══════════════════════════════════════════════════════════
export default function MapTrackingPage() {
  const { orderId } = useParams();
  const [searchParams] = useSearchParams();
  const [followRider, setFollowRider] = useState(false);

  // Customer location from query params or defaults
  const customerLat = parseFloat(searchParams.get('lat')) || 12.9825;
  const customerLng = parseFloat(searchParams.get('lng')) || 77.6068;

  const customerPosition = useMemo(
    () => ({ lat: customerLat, lng: customerLng }),
    [customerLat, customerLng]
  );

  const { trackingData, isLoading, error, isSimulating } = useTrackingPoller(orderId);

  // Calculate ETA from live tracking data (Haversine fallback)
  const etaData = useMemo(() => {
    if (!trackingData) return { distanceKm: 0, etaMinutes: 0 };
    return calculateETA(
      trackingData.lat,
      trackingData.lng,
      customerLat,
      customerLng
    );
  }, [trackingData, customerLat, customerLng]);

  // Map center = midpoint between partner and customer
  const mapCenter = useMemo(() => {
    if (!trackingData) return [customerLat, customerLng];
    return [
      (trackingData.lat + customerLat) / 2,
      (trackingData.lng + customerLng) / 2,
    ];
  }, [trackingData, customerLat, customerLng]);

  // ── Loading State ──
  if (isLoading) {
    return (
      <div className="map-loading">
        <div className="map-loading-spinner" />
        <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 14 }}>
          Loading live tracking for <strong style={{ color: '#22c55e' }}>#{orderId}</strong>...
        </p>
      </div>
    );
  }

  const partnerPosition = trackingData
    ? { lat: trackingData.lat, lng: trackingData.lng }
    : STORE_LOCATION;

  const currentEta = trackingData?.etaMinutes ?? etaData.etaMinutes;
  const currentDistance = trackingData?.distanceKm ?? etaData.distanceKm;
  const currentStatus = trackingData?.status ?? 'en_route';
  const currentBearing = trackingData?.bearing ?? 0;

  return (
    <div className="map-tracking-wrapper">
      {/* ── Status Bar ── */}
      <StatusMiniBar etaMinutes={currentEta} status={currentStatus} />

      {/* ── Error / Sim Badge ── */}
      {error && <div className="map-error-bar">⚠️ {error}</div>}

      {/* ── Map ── */}
      <div className="map-container" style={{ position: 'relative' }}>
        {isSimulating && <div className="sim-badge">🔄 Demo Mode — Live Simulation</div>}

        {/* Back Button */}
        <Link
          to={`/track/${orderId}`}
          className="map-back-btn"
        >
          <ArrowLeft size={14} /> Back to Order
        </Link>

        {/* Follow Rider Toggle */}
        <button
          className={`follow-rider-btn ${followRider ? 'active' : ''}`}
          onClick={() => setFollowRider(!followRider)}
        >
          {followRider ? <EyeOff size={14} /> : <Eye size={14} />}
          {followRider ? 'Free View' : 'Follow Rider'}
        </button>

        <MapContainer
          center={mapCenter}
          zoom={DEFAULT_ZOOM}
          style={{ height: '100%', width: '100%' }}
          zoomControl={true}
        >
          <TileLayer url={TILE_URL} attribution={TILE_ATTRIBUTION} />

          <DeliveryMarker
            partnerPosition={partnerPosition}
            customerPosition={customerPosition}
            storePosition={STORE_LOCATION}
            partnerName={trackingData?.partnerName || 'Delivery Partner'}
            bearing={currentBearing}
            followRider={followRider}
          />

          <UserLocationMarker />

          {/* Auto-fit bounds on initial load */}
          <FitBoundsControl
            partnerPosition={partnerPosition}
            customerPosition={customerPosition}
          />

          <RecentreControl
            partnerPosition={partnerPosition}
            customerPosition={customerPosition}
          />
        </MapContainer>
      </div>

      {/* ── Partner Info Card ── */}
      <PartnerInfoCard
        partnerName={trackingData?.partnerName || 'Delivery Partner'}
        partnerPhone={trackingData?.partnerPhone || ''}
        vehicleNumber={trackingData?.vehicleNumber || ''}
        rating={trackingData?.rating || 4.8}
        etaMinutes={currentEta}
        distanceKm={currentDistance}
      />
    </div>
  );
}
