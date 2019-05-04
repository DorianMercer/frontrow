'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/payouts');

const store = new Store();
const row = repo.create(store, { organizer_id: 1, amount_cents: 1000, period: 'sample', status: 'sample' });
check(repo.get(store, row.id).id === row.id, 'payouts create/get');
check(repo.list(store).length === 1, 'payouts list');
