'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/organizers');

const store = new Store();
const row = repo.create(store, { name: 'sample', slug: 'sample', email: 'sample', payout_cents: 1000 });
check(repo.get(store, row.id).id === row.id, 'organizers create/get');
check(repo.list(store).length === 1, 'organizers list');
