'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/reviews');

const store = new Store();
const row = repo.create(store, { event_id: 1, customer_id: 1, stars: 'sample', body: 'sample' });
check(repo.get(store, row.id).id === row.id, 'reviews create/get');
check(repo.list(store).length === 1, 'reviews list');
