'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/seats');

const store = new Store();
const row = repo.create(store, { venue_id: 1, section: 'sample', seat_row: 'sample', number: 'sample', status: 'sample' });
check(repo.get(store, row.id).id === row.id, 'seats create/get');
check(repo.list(store).length === 1, 'seats list');
