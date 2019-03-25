'use strict';

// Repository for `ticket_tiers`.
function create(store, data) {
  return store.insert('ticket_tiers', {
    event_id: data.event_id,
    name: data.name,
    price_cents: data.price_cents,
    quantity: data.quantity,
    sold: data.sold,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('ticket_tiers', id);
}

function list(store) {
  return store.all('ticket_tiers');
}

function byEvent(store, eventId) {
  return store.find('ticket_tiers', (t) => t.event_id === eventId);
}

function update(store, id, patch) {
  return store.update('ticket_tiers', id, patch);
}

function remove(store, id) {
  return store.remove('ticket_tiers', id);
}

module.exports = { create, get, list, byEvent, update, remove };
