'use strict';

const tiers = require('../repos/ticket_tiers');

class SoldOutError extends Error {}

function available(tier) {
  return Number(tier.quantity) - Number(tier.sold);
}

// Reserve `qty` from a general-admission tier, guarding against overselling.
function reserve(store, tierId, qty) {
  const tier = tiers.get(store, tierId);
  if (!tier) throw new Error('unknown tier');
  if (available(tier) < qty) throw new SoldOutError('not enough tickets');
  return tiers.update(store, tierId, { sold: Number(tier.sold) + qty });
}

// Percentage of an event's tickets sold across all tiers.
function sellThrough(store, eventId) {
  const ts = tiers.byEvent(store, eventId);
  const cap = ts.reduce((a, t) => a + Number(t.quantity), 0);
  const sold = ts.reduce((a, t) => a + Number(t.sold), 0);
  return cap ? Math.round((sold / cap) * 1000) / 10 : 0;
}

module.exports = { SoldOutError, available, reserve, sellThrough };
