'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/order_items');

const store = new Store();
const row = repo.create(store, { order_id: 1, tier_id: 1, seat_id: 1, price_cents: 1000 });
check(repo.get(store, row.id).id === row.id, 'order_items create/get');
check(repo.list(store).length === 1, 'order_items list');
