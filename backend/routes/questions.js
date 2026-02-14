const express = require('express');
const Question = require('../models/Question');
const auth = require('../middleware/auth');

const router = express.Router();

router.get('/', auth, async (req, res) => {
  const { subject, limit } = req.query;

  if (!subject) {
    return res.status(400).json({ message: 'Subject query parameter is required' });
  }

  const limitCount = parseInt(limit) || 20;

  try {
    const aggPipeline = [
      { $match: { subject } },
      { $sample: { size: limitCount } }
    ];

    const questions = await Question.aggregate(aggPipeline);

    // ✅ Send full question data, including correctOption
    res.json({ questions });
  } catch (err) {
    console.error("Error fetching questions:", err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
