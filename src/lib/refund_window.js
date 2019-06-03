'use strict';
function closesOn(eventIso, cutoffDays) { const d = new Date(eventIso); d.setUTCDate(d.getUTCDate() - (cutoffDays || 2)); return d.toISOString().slice(0, 10); }
module.exports = { closesOn };
