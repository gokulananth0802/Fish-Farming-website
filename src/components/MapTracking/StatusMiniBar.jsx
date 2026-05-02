export default function StatusMiniBar({ etaMinutes, status }) {
  let message = '';
  let bgColor = '';

  if (status === 'delivered') {
    message = '✅ Your order has been delivered!';
    bgColor = '#16a34a';
  } else if (status === 'arriving' || (etaMinutes !== null && etaMinutes < 3)) {
    message = '🛵 Almost there! Arriving now!';
    bgColor = '#ef4444';
  } else if (etaMinutes !== null && etaMinutes <= 15) {
    message = `🚴 Your order is on the way — Arriving in ${etaMinutes} mins`;
    bgColor = '#f97316';
  } else {
    message = `🚴 Your order is on the way — Arriving in ${etaMinutes ?? '...'} mins`;
    bgColor = '#22c55e';
  }

  // Override bg for specific ranges
  if (status !== 'delivered' && etaMinutes !== null) {
    if (etaMinutes > 15) bgColor = '#22c55e';
    else if (etaMinutes >= 5) bgColor = '#f97316';
    else bgColor = '#ef4444';
  }

  return (
    <div
      className="status-mini-bar"
      style={{ backgroundColor: bgColor }}
    >
      <span>{message}</span>
    </div>
  );
}
