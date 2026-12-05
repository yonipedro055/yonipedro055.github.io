
// Study Buddy Flashcards

document.addEventListener("DOMContentLoaded", function() {

    // Flashcard questions and answers
    const flashcards = [
        {
            question: "What does HTML stand for?",
            answer: "HyperText Markup Language"
        },
        {
            question: "What is CSS used for?",
            answer: "CSS is used to style websites."
        },
        {
            question: "What is JavaScript used for?",
            answer: "JavaScript makes websites interactive."
        },
        {
            question: "What does CSS stand for?",
            answer: "Cascading Style Sheets"
        },
        {
            question: "What is an HTML tag?",
            answer: "An HTML tag creates an element on a webpage."
        }
    ];

    // Get the HTML elements
    const flashcard = document.getElementById("flashcard");
    const cardLabel = document.getElementById("card-label");
    const cardText = document.getElementById("card-text");
    const cardHint = document.getElementById("card-hint");
    const progress = document.getElementById("progress");
    const previousButton = document.getElementById("previous");
    const nextButton = document.getElementById("next");
    const shuffleButton = document.getElementById("shuffle");
    const message = document.getElementById("message");

    // Check if the elements exist
    if (!flashcard || !cardLabel || !cardText ||
        !previousButton || !nextButton || !shuffleButton) {
        console.log("Study Buddy elements are missing.");
        return;
    }

    let currentCard = 0;
    let showingAnswer = false;

    // Display a flashcard
    function showCard() {

        cardLabel.textContent = "QUESTION";
        cardText.textContent = flashcards[currentCard].question;

        if (cardHint) {
            cardHint.textContent = "Click the card to reveal the answer";
        }

        progress.textContent =
            "Card " + (currentCard + 1) + " of " + flashcards.length;

        showingAnswer = false;
        flashcard.setAttribute("aria-label", "Show answer");

        if (message) {
            message.textContent = "";
        }
    }

    // Flip the flashcard
    flashcard.addEventListener("click", function() {

        if (showingAnswer === false) {

            cardLabel.textContent = "ANSWER";
            cardText.textContent = flashcards[currentCard].answer;

            if (cardHint) {
                cardHint.textContent = "Click the card to see the question";
            }

            flashcard.setAttribute("aria-label", "Show question");
            showingAnswer = true;

        } else {
            showCard();
        }
    });

    // Go to the next card
    nextButton.addEventListener("click", function() {

        currentCard++;

        if (currentCard >= flashcards.length) {
            currentCard = 0;
        }

        showCard();
    });

    // Go to the previous card
    previousButton.addEventListener("click", function() {

        currentCard--;

        if (currentCard < 0) {
            currentCard = flashcards.length - 1;
        }

        showCard();
    });

    // Shuffle the cards
    shuffleButton.addEventListener("click", function() {

        for (let i = flashcards.length - 1; i > 0; i--) {

            let randomNumber = Math.floor(Math.random() * (i + 1));

            let temporaryCard = flashcards[i];

            flashcards[i] = flashcards[randomNumber];

            flashcards[randomNumber] = temporaryCard;
        }

        currentCard = 0;
        showCard();

        if (message) {
            message.textContent = "Your flashcards have been shuffled!";
        }
    });

    // Display the first card
    showCard();

});

