'use strict';

const seats = require('../repos/seats');

// Best-available CONTIGUOUS seats: scan a section+row for N seats with consecutive
// numbers that are open (not blocked, sold or already held). Returns their ids, or null.
function findContiguous(store, venueId, section, row, qty, takenIds) {
  const taken = new Set((takenIds || []).map(Number));
  const rowSeats = seats.byVenue(store, venueId)
    .filter((s) => s.section === section && s.seat_row === row && s.status === 'open' && !taken.has(s.id))
    .sort((a, b) => Number(a.number) - Number(b.number));
  let run = [];
  for (const s of rowSeats) {
    if (run.length && Number(s.number) !== Number(run[run.length - 1].number) + 1) run = [];
    run.push(s);
    if (run.length === qty) return run.map((x) => x.id);
  }
  return null;
}

// Try each row of a section in order until a contiguous block fits.
function allocate(store, venueId, section, qty, takenIds) {
  const rows = [...new Set(seats.byVenue(store, venueId)
    .filter((s) => s.section === section).map((s) => s.seat_row))].sort();
  for (const row of rows) {
    const found = findContiguous(store, venueId, section, row, qty, takenIds);
    if (found) return { row, seatIds: found };
  }
  return null;
}

module.exports = { findContiguous, allocate };
