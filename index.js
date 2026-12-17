function openNav() {
    document.getElementById("tableOfContents").style.width = "15rem";
}

function closeNav() {
  document.getElementById("tableOfContents").style.width = "0";
}

const quiz = document.getElementById("quiz");
const quizData = [
    {
        question: "How many states in the US do NOT have ALPR regulations?",
        options: ["38", "29", "12", "11"],
        answer: "29"
    },
    {
        question: "How many states in the US have warrants required for some part of ALPR data access?",
        options: ["7", "29", "12", "20"],
        answer: "7"
    },
    {
        question: "How many cases of stalking by police officers using the flock surveillance system have been recorded by the Institute for Justice?",
        options: ["65", "287", "49", "105"],
        answer: "105"
    },
    {
        question: "How much money do cities spend on maintenance of surveillance cameras each year?",
        options: ["$3,000 per camera", "$500 per camera", "$300 per camera", "$1,300 per camera"],
        answer: "$3,000 per camera"
    },    
    {
        question: " How many flock camera database searches by law enforcement have been recorded with 'immigration' as a logged reason?",
        options: ["4,000", "3,000", "2,000", "1,000"],
        answer: "4,000"
    },
];

const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const submitButton = document.getElementById("submit");
const nextButton = document.getElementById("next")
const restartButton = document.getElementById("restart")

var answerExplain = [", check if your state does at https://www.findingflock.com/learn/alpr-laws-by-state/", ", Connecticut, Minnesota, Montana, North Carolina, Utah, Vermont, and Washington", ", primarily women were being stalked", ", not including installation costs for new cameras", ", and some police departments have these searches logged even if they have a department policy to not use ALPRs in immigration enforcement. "];
//answerExplain.innerHTML=answerExplain.innerHTML.replace("", "<a href='https://www.findingflock.com/learn/alpr-laws-by-state/'>$1</a>");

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
            label.appendChild(document.createTextNode(" (Correct)"+answerExplain[currentQuestion]));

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