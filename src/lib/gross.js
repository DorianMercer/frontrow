'use strict';
function gross(orders) { return orders.filter((o) => o.status === 'paid').reduce((a, o) => a + Number(o.total_cents), 0); }
module.exports = { gross };
