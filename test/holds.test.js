'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/holds');

const store = new Store();
const row = repo.create(store, { tier_id: 1, seat_id: 1, session: 'sample', expires_at: 'sample' });
check(repo.get(store, row.id).id === row.id, 'holds create/get');
check(repo.list(store).length === 1, 'holds list');
