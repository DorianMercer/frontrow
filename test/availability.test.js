'use strict';
const { Store } = require('../src/store');
const tiers = require('../src/repos/ticket_tiers');
const { reserve, available, sellThrough, SoldOutError } = require('../src/services/availability');
const store = new Store();
const ga = tiers.create(store, { event_id: 1, name: 'GA', price_cents: 5000, quantity: 100, sold: 0 });
tiers.create(store, { event_id: 1, name: 'VIP', price_cents: 15000, quantity: 20, sold: 10 });
reserve(store, ga.id, 40);
check(available(tiers.get(store, ga.id)) === 60, 'reserving reduces availability');
check(sellThrough(store, 1) === 41.7, 'sell-through across tiers (50/120)');
try { reserve(store, ga.id, 61); check(false, 'oversell should throw'); } catch (e) { check(e instanceof SoldOutError, 'oversell guarded'); }
