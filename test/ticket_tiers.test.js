'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/ticket_tiers');

const store = new Store();
const row = repo.create(store, { event_id: 1, name: 'sample', price_cents: 1000, quantity: 2, sold: 'sample' });
check(repo.get(store, row.id).id === row.id, 'ticket_tiers create/get');
check(repo.list(store).length === 1, 'ticket_tiers list');
