'use strict';

// Repository for `seats`.
function create(store, data) {
  return store.insert('seats', {
    venue_id: data.venue_id,
    section: data.section,
    seat_row: data.seat_row,
    number: data.number,
    status: data.status,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('seats', id);
}

function list(store) {
  return store.all('seats');
}

function byVenue(store, venueId) {
  return store.find('seats', (s) => s.venue_id === venueId);
}

function update(store, id, patch) {
  return store.update('seats', id, patch);
}

function remove(store, id) {
  return store.remove('seats', id);
}

module.exports = { create, get, list, byVenue, update, remove };
