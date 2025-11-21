const express = require('express');
const router = express.Router();
const Guitarist = require('../models/Guitarist');

// Get all guitarists
router.get('/', async (req, res) => {
  try {
    const guitarists = await Guitarist.find();
    res.json(guitarists);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Add a new guitarist
router.post('/', async (req, res) => {
  const guitarist = new Guitarist({
    name: req.body.name,
    band: req.body.band,
    genre: req.body.genre,
    active: req.body.active
  });
  try {
    const newGuitarist = await guitarist.save();
    res.status(201).json(newGuitarist);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
