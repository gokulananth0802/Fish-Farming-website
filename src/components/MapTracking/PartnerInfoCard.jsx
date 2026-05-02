import { useState } from 'react';
import { Phone, MessageCircle, ChevronUp, ChevronDown, User, Star, Truck } from 'lucide-react';

export default function PartnerInfoCard({
  partnerName = 'Delivery Partner',
  partnerPhone = '',
  vehicleNumber = '',
  rating = 4.8,
  etaMinutes = 0,
  distanceKm = 0,
}) {
  const [expanded, setExpanded] = useState(false);

  // Progress: approximate journey completion (15 min total assumed)
  const maxEta = 15;
  const progressPercent = Math.max(
    0,
    Math.min(100, ((maxEta - etaMinutes) / maxEta) * 100)
  );

  return (
    <div
      className={`partner-card ${expanded ? 'expanded' : ''}`}
      onClick={() => setExpanded(!expanded)}
    >
      {/* ── Mobile: Drag Handle ── */}
      <div className="partner-card-handle md:hidden">
        {expanded ? (
          <ChevronDown size={20} className="text-white/30" />
        ) : (
          <ChevronUp size={20} className="text-white/30" />
        )}
      </div>

      {/* ── Header: Always Visible ── */}
      <div className="partner-card-header">
        <div className="partner-avatar">
          <User size={24} />
        </div>
        <div className="partner-header-info">
          <h3 className="partner-name">{partnerName}</h3>
          <div className="partner-rating">
            <Star size={14} className="text-amber-400 fill-amber-400" />
            <span>{rating}</span>
          </div>
        </div>
        <div className="partner-eta-badge">
          <span className="eta-number">{etaMinutes}</span>
          <span className="eta-label">mins</span>
        </div>
      </div>

      {/* ── Expanded Content ── */}
      <div className="partner-card-body">
        {/* Vehicle */}
        {vehicleNumber && (
          <div className="partner-vehicle">
            <Truck size={14} className="text-white/40" />
            <span>{vehicleNumber}</span>
          </div>
        )}

        {/* Distance */}
        <div className="partner-distance">
          <span className="distance-value">{distanceKm} km</span>
          <span className="distance-label">away</span>
        </div>

        {/* Progress Bar */}
        <div className="partner-progress-wrap">
          <div className="partner-progress-labels">
            <span>Store</span>
            <span>Your Location</span>
          </div>
          <div className="partner-progress-bar">
            <div
              className="partner-progress-fill"
              style={{ width: `${progressPercent}%` }}
            >
              <span className="progress-scooter">🛵</span>
            </div>
          </div>
          <p className="partner-progress-text">
            {Math.round(progressPercent)}% of journey completed
          </p>
        </div>

        {/* Action Buttons */}
        <div className="partner-actions" onClick={(e) => e.stopPropagation()}>
          <a href={`tel:${partnerPhone}`} className="call-btn">
            <Phone size={16} />
            📞 Call
          </a>
          <a
            href={`https://wa.me/91${partnerPhone}`}
            target="_blank"
            rel="noreferrer"
            className="whatsapp-btn"
          >
            <MessageCircle size={16} />
            💬 WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
