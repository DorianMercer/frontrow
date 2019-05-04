'use strict';

// Repository for `payouts`.
function create(store, data) {
  return store.insert('payouts', {
    organizer_id: data.organizer_id,
    amount_cents: data.amount_cents,
    period: data.period,
    status: data.status,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('payouts', id);
}

function list(store) {
  return store.all('payouts');
}

function byOrganizer(store, organizerId) {
  return store.find('payouts', (p) => p.organizer_id === organizerId);
}

function update(store, id, patch) {
  return store.update('payouts', id, patch);
}

function remove(store, id) {
  return store.remove('payouts', id);
}

module.exports = { create, get, list, byOrganizer, update, remove };
