'use strict';

// Repository for `organizers`.
function create(store, data) {
  return store.insert('organizers', {
    name: data.name,
    slug: data.slug,
    email: data.email,
    payout_cents: data.payout_cents,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('organizers', id);
}

function list(store) {
  return store.all('organizers');
}

module.exports = { create, get, list };
