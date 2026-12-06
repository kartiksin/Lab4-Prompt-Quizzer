// Lab 4: Prompt Quizzer - A Quiz Game
// Run this file in a browser's Developer Console.

function runQuiz() {
    const questions = [
        {
            question: "Which language is used to add interactivity to web pages?",
            answer: "javascript"
        },
        {
            question: "Which HTML tag is used to create a hyperlink?",
            answer: "a"
        },
        {
            question: "Which keyword declares a variable that can be reassigned?",
            answer: "let"
        },
        {
            question: "Which method converts a string to lowercase?",
            answer: "tolowercase"
        },
        {
            question: "Which symbol is used for single-line comments in JavaScript?",
            answer: "//"
        },
        {
            question: "Which function displays a message box in the browser?",
            answer: "alert"
        }
    ];

    let score = 0;

    for (let i = 0; i < questions.length; i++) {
        const userAnswer = prompt(
            `Question ${i + 1} of ${questions.length}\n\n${questions[i].question}`
        );

        if (userAnswer === null) {
            alert("Quiz cancelled. Your quiz has ended.");
            return;
        }

        if (userAnswer.trim().toLowerCase() === questions[i].answer) {
            alert("Correct answer!");
            score++;
        } else {
            alert(`Incorrect. The correct answer is: ${questions[i].answer}`);
        }
    }

    alert(`Quiz completed!\nYour score: ${score} out of ${questions.length}`);
}

runQuiz();
