const express = require('express');
const router = express.Router();
const Quiz = require('../models/Quiz');

// Create Quiz
router.post('/create', async (req, res) => {
    const quiz = new Quiz(req.body);
    await quiz.save();
    res.send('Quiz created successfully');
});

// Get All Quizzes
router.get('/', async (req, res) => {
    const quizzes = await Quiz.find();
    res.json(quizzes);
});

// Get Quiz by ID
router.get('/:id', async (req, res) => {
    const quiz = await Quiz.findById(req.params.id);
    res.json(quiz);
});

module.exports = router;
