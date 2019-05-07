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

module.exports = { create, get, list };
