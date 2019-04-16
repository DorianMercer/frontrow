'use strict';

// Repository for `checkins`.
function create(store, data) {
  return store.insert('checkins', {
    attendee_id: data.attendee_id,
    scanned_at: data.scanned_at,
    gate: data.gate,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('checkins', id);
}

function list(store) {
  return store.all('checkins');
}

function byAttendee(store, attendeeId) {
  return store.find('checkins', (c) => c.attendee_id === attendeeId);
}

function update(store, id, patch) {
  return store.update('checkins', id, patch);
}

function remove(store, id) {
  return store.remove('checkins', id);
}

module.exports = { create, get, list, byAttendee, update, remove };
