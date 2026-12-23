
const express = require('express');
const router = express.Router();

const Question = require('../models/Question');
const authMiddleware = require('../middleware/authMiddleware');
const adminMiddleware = require('../middleware/adminMiddleware');

// Get Questions by Assessment and Subject
router.get('/', authMiddleware, async (req, res) => {
  try {
    const { assessmentName, subject } = req.query;

    const filter = {};

    if (assessmentName) filter.assessmentName = assessmentName;
    if (subject) filter.subject = subject;

    const questions = await Question.find(filter).sort({ createdAt: 1 });

    res.status(200).json({
      totalQuestions: questions.length,
      questions
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Add Question
router.post('/', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const { assessmentName, subject, question, options, answer } = req.body;

    if (!assessmentName || !subject || !question ||
        !options || options.length !== 4 || !answer) {
      return res.status(400).json({
        message: 'Please fill all required fields'
      });
    }

    const count = await Question.countDocuments({
      assessmentName,
      subject
    });

    if (count >= 10) {
      return res.status(400).json({
        message: 'This assessment already has 10 questions!'
      });
    }

    const newQuestion = new Question({
      assessmentName,
      subject,
      question,
      options,
      answer
    });

    await newQuestion.save();

    res.status(201).json({
      message: 'Question added successfully',
      question: newQuestion
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Delete Question
router.delete('/:id', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const question = await Question.findByIdAndDelete(req.params.id);

    if (!question) {
      return res.status(404).json({
        message: 'Question not found'
      });
    }

    res.status(200).json({
      message: 'Question deleted successfully'
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
