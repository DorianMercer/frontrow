'use strict';

// Repository for `events`.
function create(store, data) {
  return store.insert('events', {
    organizer_id: data.organizer_id,
    venue_id: data.venue_id,
    title: data.title,
    slug: data.slug,
    category: data.category,
    starts_at: data.starts_at,
    status: data.status,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('events', id);
}

function list(store) {
  return store.all('events');
}

function byOrganizer(store, organizerId) {
  return store.find('events', (e) => e.organizer_id === organizerId);
}

function byVenue(store, venueId) {
  return store.find('events', (e) => e.venue_id === venueId);
}

function bySlug(store, slug) {
  return store.findOne('events', (e) => e.slug === slug);
}

function update(store, id, patch) {
  return store.update('events', id, patch);
}

function remove(store, id) {
  return store.remove('events', id);
}

module.exports = { create, get, list, byOrganizer, byVenue, bySlug, update, remove };
