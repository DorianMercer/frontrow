'use strict';
// 'A12' from section A, row 1, seat 12 (row folded into the section letter block).
function label(section, row, number) { return section + row + '-' + number; }
module.exports = { label };
