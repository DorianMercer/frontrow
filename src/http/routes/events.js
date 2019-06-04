'use strict';
const express = require('express');
const events = require('../../repos/events');
const { sellThrough } = require('../../services/availability');
const { rating } = require('../../services/catalog');
module.exports = function (store) {
  const router = express.Router();
  router.get('/:id', (req, res) => {
    const e = events.get(store, Number(req.params.id));
    if (!e) return res.status(404).json({ error: 'not found' });
    res.json({ event: e, soldPct: sellThrough(store, e.id), rating: rating(store, e.id) });
  });
  return router;
};
