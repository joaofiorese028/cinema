const express = require('express');

const { combos } = require('../db/data');

const router = express.Router();

router.get('/', (_req, res) => {
  res.json(combos);
});

module.exports = router;
