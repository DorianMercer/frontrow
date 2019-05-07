'use strict';

// Repository for `reviews`.
function create(store, data) {
  return store.insert('reviews', {
    event_id: data.event_id,
    customer_id: data.customer_id,
    stars: data.stars,
    body: data.body,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('reviews', id);
}

function list(store) {
  return store.all('reviews');
}

function byEvent(store, eventId) {
  return store.find('reviews', (r) => r.event_id === eventId);
}

function update(store, id, patch) {
  return store.update('reviews', id, patch);
}

function remove(store, id) {
  return store.remove('reviews', id);
}

module.exports = { create, get, list, byEvent, update, remove };
