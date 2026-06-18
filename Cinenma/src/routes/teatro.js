const express = require('express');

const { pecas } = require('../db/data');

const router = express.Router();

router.get('/', (_req, res) => {
  res.json(pecas);
});

module.exports = router;
