'use strict';
const { Store } = require('../src/store');
const organizers = require('../src/repos/organizers');
const venues = require('../src/repos/venues');
function seed(store) {
  store = store || new Store();
  const org = organizers.create(store, { name: 'Riverside Live', slug: 'riverside-live', email: 'box@riverside.test', payout_cents: 0 });
  venues.create(store, { organizer_id: org.id, name: 'Riverside Amphitheater', city: 'Austin', capacity: 4200, reserved_seating: true });
  return store;
}
module.exports = { seed };
if (require.main === module) { seed(); console.log('seeded demo organizer'); }
