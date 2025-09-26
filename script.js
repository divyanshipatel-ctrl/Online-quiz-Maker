/* ----------------------------------------
   CREATE QUIZ PAGE LOGIC
---------------------------------------- */
let questionCount = 0;
const questionsContainer = document.getElementById('questions-container');
const addQuestionBtn = document.getElementById('add-question-btn');
const quizForm = document.getElementById('quiz-form');

if(addQuestionBtn) {
    addQuestionBtn.addEventListener('click', () => {
        questionCount++;
        const questionCard = document.createElement('div');
        questionCard.classList.add('question-card');
        questionCard.innerHTML = `
            <h5>Question ${questionCount}</h5>
            <div class="mb-3">
                <label class="form-label">Question Text</label>
                <input type="text" class="form-control" name="question${questionCount}" placeholder="Enter question" required>
            </div>
            <div class="mb-3">
                <label class="form-label">Options</label>
                <input type="text" class="form-control mb-1" name="question${questionCount}_option1" placeholder="Option 1" required>
                <input type="text" class="form-control mb-1" name="question${questionCount}_option2" placeholder="Option 2" required>
                <input type="text" class="form-control mb-1" name="question${questionCount}_option3" placeholder="Option 3" required>
                <input type="text" class="form-control mb-1" name="question${questionCount}_option4" placeholder="Option 4" required>
            </div>
            <div class="mb-3">
                <label class="form-label">Correct Answer (Option Number 1-4)</label>
                <input type="number" class="form-control" name="question${questionCount}_answer" min="1" max="4" required>
            </div>
        `;
        questionsContainer.appendChild(questionCard);
    });

    quizForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const quizTitle = document.getElementById('quiz-title').value;
        const formData = new FormData(e.target);
        const questions = [];

        for (let i = 1; i <= questionCount; i++) {
            const questionText = formData.get(`question${i}`);
            const options = [
                formData.get(`question${i}_option1`),
                formData.get(`question${i}_option2`),
                formData.get(`question${i}_option3`),
                formData.get(`question${i}_option4`)
            ];
            const correctAnswer = formData.get(`question${i}_answer`);
            questions.push({ question: questionText, options, correctAnswer });
        }

        const quiz = { title: quizTitle, questions };
        console.log('Quiz Saved:', quiz);
        alert('Quiz saved! Check console for data.');
        e.target.reset();
        questionsContainer.innerHTML = '';
        questionCount = 0;
    });
}

/* ----------------------------------------
   TAKE QUIZ PAGE LOGIC
---------------------------------------- */
let currentQuestion = 0;
let score = 0;
let selectedOption = null;

const quizTitleEl = document.getElementById('quiz-title');
const questionText = document.getElementById('question-text');
const optionsList = document.getElementById('options-list');
const nextBtn = document.getElementById('next-btn');
const scoreContainer = document.getElementById('score-container');
const scoreElement = document.getElementById('score');

if(quizTitleEl) {
    // Example quiz data; replace with backend fetch
    const quiz = {
        title: "Sample Quiz",
        questions: [
            {
                question: "What is the capital of France?",
                options: ["Paris", "London", "Berlin", "Rome"],
                correctAnswer: "1"
            },
            {
                question: "2 + 2 = ?",
                options: ["3", "4", "5", "6"],
                correctAnswer: "2"
            },
            {
                question: "Which planet is known as the Red Planet?",
                options: ["Earth", "Mars", "Jupiter", "Venus"],
                correctAnswer: "2"
            }
        ]
    };

    quizTitleEl.innerText = quiz.title;

    function loadQuestion() {
        selectedOption = null;
        const q = quiz.questions[currentQuestion];
        questionText.innerText = `Q${currentQuestion+1}. ${q.question}`;
        optionsList.innerHTML = "";
        q.options.forEach((opt, index) => {
            const li = document.createElement('li');
            li.className = "list-group-item option";
            li.innerText = opt;
            li.dataset.value = index + 1;
            li.addEventListener('click', () => {
                selectedOption = li.dataset.value;
                Array.from(optionsList.children).forEach(child => child.classList.remove('active'));
                li.classList.add('active');
            });
            optionsList.appendChild(li);
        });

        nextBtn.innerText = (currentQuestion === quiz.questions.length - 1) ? "Submit" : "Next";
    }

    nextBtn.addEventListener('click', () => {
        if(!selectedOption){
            alert("Please select an option!");
            return;
        }
        if(selectedOption === quiz.questions[currentQuestion].correctAnswer) score++;
        currentQuestion++;
        if(currentQuestion < quiz.questions.length){
            loadQuestion();
        } else {
            showScore();
        }
    });

    function showScore(){
        document.getElementById('quiz-container').style.display = "none";
        scoreContainer.style.display = "block";
        scoreElement.innerText = `${score} / ${quiz.questions.length}`;
    }

    loadQuestion();
}

/* ----------------------------------------
   RESULTS PAGE LOGIC
---------------------------------------- */
const resultsContainer = document.getElementById('results-container');
if(resultsContainer){
    // Example data; replace with actual result data
    const quizResults = {
        title: "Sample Quiz",
        questions: [
            { question: "What is the capital of France?", options: ["Paris", "London", "Berlin", "Rome"], selectedAnswer: "1", correctAnswer: "1" },
            { question: "2 + 2 = ?", options: ["3", "4", "5", "6"], selectedAnswer: "1", correctAnswer: "2" },
            { question: "Which planet is known as the Red Planet?", options: ["Earth", "Mars", "Jupiter", "Venus"], selectedAnswer: "2", correctAnswer: "2" }
        ]
    };
    let totalScore = 0;

    quizResults.questions.forEach((q, index) => {
        if(q.selectedAnswer === q.correctAnswer) totalScore++;
        const card = document.createElement('div');
        card.className = "question-card";
        card.innerHTML = `
            <h5>Q${index+1}: ${q.question}</h5>
            <p>Options: ${q.options.join(', ')}</p>
            <p>Your Answer: <span class="${q.selectedAnswer === q.correctAnswer ? 'correct' : 'wrong'}">${q.options[parseInt(q.selectedAnswer)-1]}</span></p>
            <p>Correct Answer: <span class="correct">${q.options[parseInt(q.correctAnswer)-1]}</span></p>
        `;
        resultsContainer.appendChild(card);
    });

    const scoreEl = document.getElementById('score');
    if(scoreEl) scoreEl.innerText = `${totalScore} / ${quizResults.questions.length}`;
}
