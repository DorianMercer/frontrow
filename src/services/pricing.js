'use strict';

const promos = require('../repos/promo_codes');

// Booking fee: 6% of the discounted subtotal plus a flat 99c per order.
function fee(subtotalCents) {
  return Math.round(subtotalCents * 0.06) + 99;
}

// Discount from a promo code (integer cents), honouring redemption caps.
function applyPromo(subtotalCents, promo) {
  if (!promo) return 0;
  if (promo.max_redemptions != null && Number(promo.times_redeemed) >= Number(promo.max_redemptions)) return 0;
  if (promo.kind === 'percent') return Math.round(subtotalCents * (Number(promo.amount) / 100));
  return Math.min(subtotalCents, Number(promo.amount));
}

// Quote an order: subtotal from line items, promo discount, fees, total.
function quote(store, items, promo) {
  const subtotal = items.reduce((a, it) => a + Number(it.price_cents) * Number(it.qty || 1), 0);
  const discount = applyPromo(subtotal, promo);
  const net = subtotal - discount;
  const fees = fee(net);
  return { subtotal, discount, fees, total: net + fees };
}

function resolve(store, code) {
  return code ? promos.byCode(store, code) : null;
}

module.exports = { fee, applyPromo, quote, resolve };
