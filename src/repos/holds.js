'use strict';

// Repository for `holds`.
function create(store, data) {
  return store.insert('holds', {
    tier_id: data.tier_id,
    seat_id: data.seat_id,
    session: data.session,
    expires_at: data.expires_at,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('holds', id);
}

function list(store) {
  return store.all('holds');
}

function byTier(store, tierId) {
  return store.find('holds', (h) => h.tier_id === tierId);
}

function update(store, id, patch) {
  return store.update('holds', id, patch);
}

function remove(store, id) {
  return store.remove('holds', id);
}

module.exports = { create, get, list, byTier, update, remove };
