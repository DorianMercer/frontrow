'use strict';
function dollars(cents) { return '$' + (cents / 100).toFixed(2); }
module.exports = { dollars };
