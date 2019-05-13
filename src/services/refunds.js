'use strict';

const refunds = require('../repos/refunds');

// Full days between a refund request and the event.
function daysBefore(requestedOn, eventDate) {
  return Math.floor((Date.parse(eventDate) - Date.parse(requestedOn)) / 86400000);
}

// Refundable only outside the cutoff window (default: 2 days before the event).
function refundable(requestedOn, eventDate, cutoffDays) {
  return daysBefore(requestedOn, eventDate) >= (cutoffDays == null ? 2 : cutoffDays);
}

// Issue a refund if within policy; idempotent per order.
function refund(store, order, requestedOn, eventDate, cutoffDays) {
  if (!refundable(requestedOn, eventDate, cutoffDays)) return null;
  const existing = refunds.byOrder(store, order.id)[0];
  if (existing) return existing;
  return refunds.create(store, { order_id: order.id, amount_cents: Number(order.total_cents), reason: 'requested', status: 'refunded' });
}

module.exports = { daysBefore, refundable, refund };
