'use strict';

// Repository for `venues`.
function create(store, data) {
  return store.insert('venues', {
    organizer_id: data.organizer_id,
    name: data.name,
    city: data.city,
    capacity: data.capacity,
    reserved_seating: data.reserved_seating,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('venues', id);
}

function list(store) {
  return store.all('venues');
}

function byOrganizer(store, organizerId) {
  return store.find('venues', (v) => v.organizer_id === organizerId);
}

function update(store, id, patch) {
  return store.update('venues', id, patch);
}

function remove(store, id) {
  return store.remove('venues', id);
}

module.exports = { create, get, list, byOrganizer, update, remove };
