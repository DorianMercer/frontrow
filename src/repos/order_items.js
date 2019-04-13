'use strict';

// Repository for `order_items`.
function create(store, data) {
  return store.insert('order_items', {
    order_id: data.order_id,
    tier_id: data.tier_id,
    seat_id: data.seat_id,
    price_cents: data.price_cents,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('order_items', id);
}

function list(store) {
  return store.all('order_items');
}

function byOrder(store, orderId) {
  return store.find('order_items', (i) => i.order_id === orderId);
}

function update(store, id, patch) {
  return store.update('order_items', id, patch);
}

function remove(store, id) {
  return store.remove('order_items', id);
}

module.exports = { create, get, list, byOrder, update, remove };
