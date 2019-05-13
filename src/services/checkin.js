'use strict';

const attendees = require('../repos/attendees');
const checkins = require('../repos/checkins');

// Scan a ticket code at the gate. Idempotent: a second scan is reported, not
// double-counted.
function checkIn(store, code, scannedAt, gate) {
  const att = attendees.byCode(store, code);
  if (!att) return { ok: false, reason: 'unknown' };
  const existing = checkins.byAttendee(store, att.id)[0];
  if (existing) return { ok: false, reason: 'already', at: existing.scanned_at };
  checkins.create(store, { attendee_id: att.id, scanned_at: scannedAt || null, gate: gate || 'main' });
  return { ok: true, attendee: att };
}

module.exports = { checkIn };
