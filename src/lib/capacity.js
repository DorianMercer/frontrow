'use strict';
function pct(sold, cap) { return cap ? Math.round((sold / cap) * 1000) / 10 : 0; }
module.exports = { pct };
