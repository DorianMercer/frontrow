'use strict';
const MON = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
function shortDate(iso) { const d = new Date(iso); return MON[d.getUTCMonth()] + ' ' + d.getUTCDate(); }
module.exports = { shortDate };
