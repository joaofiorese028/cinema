const express = require('express');

const { cinemas } = require('../db/data');

const router = express.Router();

router.get('/', (_req, res) => {
  res.json(cinemas);
});

module.exports = router;
