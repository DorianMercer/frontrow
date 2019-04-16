'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/checkins');

const store = new Store();
const row = repo.create(store, { attendee_id: 1, scanned_at: 'sample', gate: 'sample' });
check(repo.get(store, row.id).id === row.id, 'checkins create/get');
check(repo.list(store).length === 1, 'checkins list');
