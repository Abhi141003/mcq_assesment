const express = require("express");
const mongoose = require("mongoose");
const TestResult = require("../models/TestResult");
const Question = require("../models/Question");
const auth = require("../middleware/auth");

const router = express.Router();

// ✅ Submit Test Route
router.post("/", auth, async (req, res) => {
  const { subject, answers, questionIds, date } = req.body;
  

  if (
    !subject ||
    !answers ||
    !Array.isArray(answers) ||
    !Array.isArray(questionIds)
  ) {
    return res.status(400).json({
      message: "Subject, answers, and questionIds are required",
    });
  }

  try {
    // Convert string IDs to ObjectId
    const questionObjectIds = questionIds.map((id) =>
      new mongoose.Types.ObjectId(id)
    );

    // Fetch exact questions
    const questions = await Question.find({ _id: { $in: questionObjectIds } });

    if (questions.length !== questionObjectIds.length) {
      return res.status(404).json({ message: "Some questions not found" });
    }

    // Create map for quick lookup
    const questionMap = {};
    questions.forEach((q) => {
      questionMap[q._id.toString()] = q;
    });

    // Score calculation
    let correct = 0;
    for (let i = 0; i < answers.length; i++) {
      const qId = questionObjectIds[i].toString();
      const question = questionMap[qId];
      if (question && answers[i] === question.correctOption) {
        correct++;
      }
    }
    

    const score = (correct / answers.length) * 100;

    // Save test result
    const result = new TestResult({
      user: req.userId,
      subject,
      answers,
      questionIds: questionObjectIds,
      score,
      date: date ? new Date(date) : new Date(),
    });

    await result.save();

    res.status(201).json({
      message: "Test result saved",
      score: score.toFixed(2),
      correctCount: correct,
    });
  } catch (err) {
    console.error("❌ Error submitting test:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// ✅ Get All Past Test Results
router.get("/", auth, async (req, res) => {
  try {
    const tests = await TestResult.find({ user: req.userId })
      .sort({ date: -1 })
      .populate("questionIds", "question"); // optional: populate questions
    res.json({ tests });
  } catch (err) {
    console.error("❌ Error fetching tests:", err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
