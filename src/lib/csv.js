'use strict';
function toCsv(rows) { return ['code,name,checked_in'].concat(rows.map((r) => r.code + ',' + r.name + ',' + (r.in ? 'yes' : 'no'))).join('\n'); }
module.exports = { toCsv };
