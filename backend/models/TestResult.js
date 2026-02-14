 
const mongoose = require('mongoose');

const testResultSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  subject: { type: String, required: true },
  answers: [{ type: Number }],
  questionIds: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Question' }],
  score: { type: Number, required: true },
  date: { type: Date, default: Date.now }
});

module.exports = mongoose.model('TestResult', testResultSchema);
