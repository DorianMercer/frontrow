'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/orders');

const store = new Store();
const row = repo.create(store, { event_id: 1, customer_id: 1, subtotal_cents: 1000, fees_cents: 1000, total_cents: 1000, status: 'sample', placed_on: 'sample' });
check(repo.get(store, row.id).id === row.id, 'orders create/get');
check(repo.list(store).length === 1, 'orders list');
