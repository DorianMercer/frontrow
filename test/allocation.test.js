'use strict';
const { Store } = require('../src/store');
const seats = require('../src/repos/seats');
const { findContiguous, allocate } = require('../src/services/allocation');
const store = new Store();
function seat(sec, row, n, status) { return seats.create(store, { venue_id: 1, section: sec, seat_row: row, number: n, status: status || 'open' }); }
const s1 = seat('A', '1', 1);
const s2 = seat('A', '1', 2);
const s3 = seat('A', '1', 3);
seat('A', '1', 4, 'sold');
const s5 = seat('A', '1', 5);
const s6 = seat('A', '1', 6);
const s7 = seat('A', '1', 7);
check(findContiguous(store, 1, 'A', '1', 3).join(',') === [s1.id, s2.id, s3.id].join(','), 'first 3 adjacent seats');
check(findContiguous(store, 1, 'A', '1', 3, [s2.id]).join(',') === [s5.id, s6.id, s7.id].join(','), 'skips a taken seat, finds the next run');
check(findContiguous(store, 1, 'A', '1', 4, [s2.id]) === null, 'no run of 4 once a seat is taken');
const alloc = allocate(store, 1, 'A', 3);
check(alloc && alloc.seatIds.length === 3, 'allocate picks a row with a fitting block');
