// Import dependencies
const express = require('express');
const path = require('path');
const app = express();

// Middleware to parse JSON and form data
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files from 'frontend' folder
app.use(express.static(path.join(__dirname, 'frontend')));

// Example routes
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'frontend', 'index.html'));
});

app.get('/create-quiz', (req, res) => {
    res.sendFile(path.join(__dirname, 'frontend', 'create-quiz.html'));
});

app.get('/take-quiz', (req, res) => {
    res.sendFile(path.join(__dirname, 'frontend', 'take-quiz.html'));
});

app.get('/quiz-list', (req, res) => {
    res.sendFile(path.join(__dirname, 'frontend', 'quiz-list.html'));
});

app.get('/results', (req, res) => {
    res.sendFile(path.join(__dirname, 'frontend', 'results.html'));
});

// 404 Error handler
app.use((req, res) => {
    res.status(404).send('404 - Page Not Found');
});

// Start server
const PORT = process.env.PORT || 50300;
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
