'use strict';

// Repository for `audit_log`.
function create(store, data) {
  return store.insert('audit_log', {
    event_id: data.event_id,
    actor: data.actor,
    action: data.action,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('audit_log', id);
}

function list(store) {
  return store.all('audit_log');
}

function byEvent(store, eventId) {
  return store.find('audit_log', (a) => a.event_id === eventId);
}

function update(store, id, patch) {
  return store.update('audit_log', id, patch);
}

function remove(store, id) {
  return store.remove('audit_log', id);
}

module.exports = { create, get, list, byEvent, update, remove };
