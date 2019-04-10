'use strict';

// Repository for `orders`.
function create(store, data) {
  return store.insert('orders', {
    event_id: data.event_id,
    customer_id: data.customer_id,
    subtotal_cents: data.subtotal_cents,
    fees_cents: data.fees_cents,
    total_cents: data.total_cents,
    status: data.status,
    placed_on: data.placed_on,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('orders', id);
}

function list(store) {
  return store.all('orders');
}

function byEvent(store, eventId) {
  return store.find('orders', (o) => o.event_id === eventId);
}

function byCustomer(store, customerId) {
  return store.find('orders', (o) => o.customer_id === customerId);
}

function update(store, id, patch) {
  return store.update('orders', id, patch);
}

function remove(store, id) {
  return store.remove('orders', id);
}

module.exports = { create, get, list, byEvent, byCustomer, update, remove };
