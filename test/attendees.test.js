'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/attendees');

const store = new Store();
const row = repo.create(store, { order_item_id: 1, name: 'sample', code: 'sample' });
check(repo.get(store, row.id).id === row.id, 'attendees create/get');
check(repo.list(store).length === 1, 'attendees list');
