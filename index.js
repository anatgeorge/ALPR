function openNav() {
    document.getElementById("tableOfContents").style.width = "15rem";
    document.getElementById("content").style.marginLeft = "15rem";//not actually doing anything rn..
}

function closeNav() {
  document.getElementById("tableOfContents").style.width = "0";
  document.getElementById("content").style.marginLeft ="0";//not actually doing anything rn..
}

const quiz = document.getElementById("quiz");
const quizData = [
    {
        question: "Question 1",
        options: ["option 1", "option 2", "option 3", "option 4"],
        answer: "option 1"
    },
    {
        question: "Question 2",
        options: ["option 1", "option 2", "option 3", "option 4"],
        answer: "option 3"
    },
    // Add more questions here
];

const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const submitButton = document.getElementById("submit");
const nextButton = document.getElementById("next")
const restartButton = document.getElementById("restart")

let currentQuestion = 0;
let score = 0;

function showQuestion() {
    const question = quizData[currentQuestion];
    questionElement.innerText = question.question;

    submitButton.style.display = "inline-block"; //show submit button, hide others
    nextButton.style.display = "none";
    restartButton.style.display = "none";

    optionsElement.innerHTML = "";
    question.options.forEach(option => {
        const input = document.createElement("input");
        input.type = "radio";
        input.name = "questionOption"
        input.value = option;

        const label = document.createElement("label");
        label.style.display = "block";
        label.appendChild(input);
        label.appendChild(document.createTextNode(" " + option));
        optionsElement.appendChild(label);
    });
}

function submitAnswer() {
    const selectedInput = optionsElement.querySelector('input[name="questionOption"]:checked');

    if (!selectedInput) return; //only submit if an answer is slected

    const correctAnswer = quizData[currentQuestion].answer;

    if (selectedInput.value === correctAnswer) {
        score++;
    }

    const allInputs = optionsElement.querySelectorAll('input[name="questionOption"]');
    allInputs.forEach(input => {
        input.disabled = true; //disable input buttons
        const label = input.parentElement;

        if (input.value === correctAnswer) { //style correct answer
            label.style.color = "green";
            label.style.fontWeight = "bold";
            label.appendChild(document.createTextNode(" (Correct)"));

        } else if (input.checked) { //style incorrect answer
            label.style.color = "red";
            label.appendChild(document.createTextNode(" (Your answer)"));
        }
    });

    submitButton.style.display = "none"; //replace submit button with next button
    nextButton.style.display = "inline-block";

}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;
    showQuestion();
}


function nextQuestion(e) {
    currentQuestion++;

    if (currentQuestion < quizData.length) {
        showQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    questionElement.innerText = "Quiz Completed!"; 
    optionsElement.innerHTML = `
      <p>Your score: ${score}/${quizData.length}</p> 
    `;
    submitButton.style.display = "none"; //show restart button, hide others
    nextButton.style.display = "none";
    restartButton.style.display = "inline-block";

    document.getElementById("restart").addEventListener("click", restartQuiz);
}

submitButton.addEventListener("click", submitAnswer);
nextButton.addEventListener("click", nextQuestion);
restartButton.addEventListener("click", nextQuestion);

showQuestion();