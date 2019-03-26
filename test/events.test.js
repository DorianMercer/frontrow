'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/events');

const store = new Store();
const row = repo.create(store, { organizer_id: 1, venue_id: 1, title: 'sample', slug: 'sample', category: 'sample', starts_at: 'sample', status: 'sample' });
check(repo.get(store, row.id).id === row.id, 'events create/get');
check(repo.list(store).length === 1, 'events list');
