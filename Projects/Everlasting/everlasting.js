
// Everlasting Quiz

const questions = [
    {
        question: "Where is the Everglades located?",
        answers: ["Florida", "Texas", "California"],
        correct: "Florida"
    },
    {
        question: "Which animal lives in the Everglades?",
        answers: ["Penguin", "American alligator", "Polar bear"],
        correct: "American alligator"
    },
    {
        question: "What can harm the Everglades?",
        answers: ["Pollution", "Cleaning water", "Protecting wildlife"],
        correct: "Pollution"
    }
];

let currentQuestion = 0;
let score = 0;

document.addEventListener("DOMContentLoaded", function() {

    const questionText = document.getElementById("question");
    const answers = document.getElementById("answers");
    const result = document.getElementById("quiz-result");
    const restartButton = document.getElementById("restart-button");

    // Check that the quiz HTML exists
    if (!questionText || !answers || !result || !restartButton) {
        console.log("Quiz HTML elements could not be found.");
        return;
    }

    // Display a question
    function showQuestion() {
        questionText.textContent = questions[currentQuestion].question;
        answers.innerHTML = "";
        result.textContent = "";

        questions[currentQuestion].answers.forEach(function(answer) {

            const button = document.createElement("button");

            button.textContent = answer;

            button.addEventListener("click", function() {
                checkAnswer(answer);
            });

            answers.appendChild(button);
        });
    }

    // Check the selected answer
    function checkAnswer(answer) {

        if (answer === questions[currentQuestion].correct) {
            score++;
        }

        currentQuestion++;

        if (currentQuestion < questions.length) {
            showQuestion();
        } else {
            questionText.textContent = "Quiz completed!";
            answers.innerHTML = "";
            result.textContent = "Your score: " + score + " out of " + questions.length;
        }
    }

    // Restart the quiz
    restartButton.addEventListener("click", function() {
        currentQuestion = 0;
        score = 0;
        showQuestion();
    });

    // Start the quiz
    showQuestion();
});

