'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/promo_codes');

const store = new Store();
const row = repo.create(store, { event_id: 1, code: 'sample', kind: 'sample', amount: 'sample', max_redemptions: 2, times_redeemed: 'sample' });
check(repo.get(store, row.id).id === row.id, 'promo_codes create/get');
check(repo.list(store).length === 1, 'promo_codes list');
