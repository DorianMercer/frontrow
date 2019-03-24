'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/venues');

const store = new Store();
const row = repo.create(store, { organizer_id: 1, name: 'sample', city: 'sample', capacity: 'sample', reserved_seating: 'sample' });
check(repo.get(store, row.id).id === row.id, 'venues create/get');
check(repo.list(store).length === 1, 'venues list');
