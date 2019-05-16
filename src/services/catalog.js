'use strict';

const reviews = require('../repos/reviews');
const events = require('../repos/events');
const { sellThrough } = require('./availability');

function rating(store, eventId) {
  const rs = reviews.byEvent(store, eventId);
  if (!rs.length) return 0;
  return Math.round((rs.reduce((a, r) => a + Number(r.stars), 0) / rs.length) * 10) / 10;
}

// On-sale events for an organizer, ranked by how close to selling out they are.
function trending(store, organizerId, limit) {
  return events.byOrganizer(store, organizerId)
    .filter((e) => e.status === 'on_sale')
    .map((e) => ({ event: e, soldPct: sellThrough(store, e.id), rating: rating(store, e.id) }))
    .sort((a, b) => b.soldPct - a.soldPct)
    .slice(0, limit || 10);
}

module.exports = { rating, trending };
