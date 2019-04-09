'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/customers');

const store = new Store();
const row = repo.create(store, { name: 'sample', email: 'sample', city: 'sample' });
check(repo.get(store, row.id).id === row.id, 'customers create/get');
check(repo.list(store).length === 1, 'customers list');
