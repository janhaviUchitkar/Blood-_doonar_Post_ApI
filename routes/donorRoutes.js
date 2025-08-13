const express = require('express');
const router = express.Router();
const Donor = require('../models/Donor');

// POST API to save donor data
router.post('/', async (req, res) => {
  try {
    const newDonor = new Donor(req.body);
    const savedDonor = await newDonor.save();
    res.status(201).json({ message: '✅ Donor data saved successfully', data: savedDonor });
  } catch (err) {
    res.status(500).json({ message: '❌ Failed to save donor data', error: err.message });
  }
});

module.exports = router;
