const express = require('express');

const { filmes } = require('../db/data');

const router = express.Router();

router.get('/', (_req, res) => {
  res.json(filmes);
});

module.exports = router;
