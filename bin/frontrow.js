#!/usr/bin/env node
'use strict';
const { Store } = require('../src/store');
const { trending } = require('../src/services/catalog');
function main(argv) {
  const store = new Store();
  if (argv[0] === 'trending') console.log(JSON.stringify(trending(store, Number(argv[1]) || 1, 10)));
  else console.log('usage: frontrow trending <organizerId>');
}
main(process.argv.slice(2));
