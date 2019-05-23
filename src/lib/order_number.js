'use strict';
function orderNo(id, year) { return 'FR-' + (year || 2019) + '-' + String(id).padStart(6, '0'); }
module.exports = { orderNo };
