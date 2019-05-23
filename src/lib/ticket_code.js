'use strict';
// Deterministic base36 code from an order-item id (a real system would sign this).
function code(orderItemId) { return 'TKT-' + Number(orderItemId).toString(36).toUpperCase().padStart(5, '0'); }
module.exports = { code };
