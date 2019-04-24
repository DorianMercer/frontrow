'use strict';

// Repository for `promo_codes`.
function create(store, data) {
  return store.insert('promo_codes', {
    event_id: data.event_id,
    code: data.code,
    kind: data.kind,
    amount: data.amount,
    max_redemptions: data.max_redemptions,
    times_redeemed: data.times_redeemed,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('promo_codes', id);
}

function list(store) {
  return store.all('promo_codes');
}

function byEvent(store, eventId) {
  return store.find('promo_codes', (p) => p.event_id === eventId);
}

function byCode(store, code) {
  return store.findOne('promo_codes', (p) => p.code === code);
}

function update(store, id, patch) {
  return store.update('promo_codes', id, patch);
}

function remove(store, id) {
  return store.remove('promo_codes', id);
}

module.exports = { create, get, list, byEvent, byCode, update, remove };
