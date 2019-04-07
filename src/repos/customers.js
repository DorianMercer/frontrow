'use strict';

// Repository for `customers`.
function create(store, data) {
  return store.insert('customers', {
    name: data.name,
    email: data.email,
    city: data.city,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('customers', id);
}

function list(store) {
  return store.all('customers');
}

function byEmail(store, email) {
  return store.findOne('customers', (c) => c.email === email);
}

function update(store, id, patch) {
  return store.update('customers', id, patch);
}

function remove(store, id) {
  return store.remove('customers', id);
}

module.exports = { create, get, list, byEmail, update, remove };
