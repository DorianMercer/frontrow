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

function bySlug(store, slug) {
  return store.findOne('organizers', (o) => o.slug === slug);
}

function update(store, id, patch) {
  return store.update('organizers', id, patch);
}

function remove(store, id) {
  return store.remove('organizers', id);
}

module.exports = { create, get, list, bySlug, update, remove };
