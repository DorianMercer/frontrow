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

module.exports = { create, get, list };
