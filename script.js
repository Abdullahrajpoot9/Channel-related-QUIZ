// Mirzapur Fan Oriented High-Engagement Questions
const quizData = [
    {
        question: "1. 'Dukh unka hota hai jo peeche reh jaate hain' — Yeh mashhoor dialogue kis season mein kisne bola tha?",
        options: ["Kaleen Bhaiya", "Guddu Pandit", "Sharad Shukla", "Bablu Pandit"],
        correct: 0
    },
    {
        question: "2. Tripathi Khandan ki gaddi par baithne ke liye kis character ne sabse zyada dimaag lagaya?",
        options: ["Munna Bhaiya", "Sharad Shukla", "Guddu Bhaiya", "Chacha"],
        correct: 1
    },
    {
        question: "3. 'Hum amar hain...' — Munna Bhaiya ne yeh baat hospital ke bed par kis se kahi thi?",
        options: ["Compounder", "Sweety", "Guddu & Bablu", "Kaleen Bhaiya"],
        correct: 2
    },
    {
        question: "4. Shukla Bhaiya ko Mirzapur kyun chahiye tha?",
        options: ["Kala dhanda chalane ke liye", "Apne baap Ka badla lene ke liye", "Guddu se dosti ke liye", "Business barhane ke liye"],
        correct: 1
    },
    {
        question: "5. King of Purvanchal ke asre ke mutabiq, gaddi par baithne ka asli haqdaar kaun hai?",
        options: ["Jo darta nahi", "Jo dimaag aur takat dono chalata hai", "Jo sirf dhanda samjhta hai", "Jo Kaleen bhaiya ka wafadar hai"],
        correct: 1
    }
];

let currentQuestionIndex = 0;
let score = 0;

const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");
const questionNumber = document.getElementById("question-number");
const progressFill = document.getElementById("progress-fill");
const nextButton = document.getElementById("next-btn");
const quizBox = document.getElementById("quiz-box");
const resultBox = document.getElementById("result-box");
const resultText = document.getElementById("result-text");

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    quizBox.classList.remove("hidden");
    resultBox.classList.add("hidden");
    loadQuestion();
}

function loadQuestion() {
    resetState();
    let currentQuestion = quizData[currentQuestionIndex];
    
    // Set Question Text
    questionText.innerText = currentQuestion.question;
    
    // Update Progress
    questionNumber.innerText = `Question ${currentQuestionIndex + 1} of ${quizData.length}`;
    progressFill.style.width = `${((currentQuestionIndex + 1) / quizData.length) * 100}%`;

    // Load Options
    currentQuestion.options.forEach((option, index) => {
        const button = document.createElement("button");
        button.innerText = option;
        button.classList.add("option-btn");
        button.addEventListener("click", () => selectOption(button, index));
        optionsContainer.appendChild(button);
    });
}

function resetState() {
    nextButton.classList.add("hidden-btn");
    while (optionsContainer.firstChild) {
        optionsContainer.removeChild(optionsContainer.firstChild);
    }
}

function selectOption(selectedBtn, index) {
    let correctIdx = quizData[currentQuestionIndex].correct;
    const allButtons = optionsContainer.querySelectorAll(".option-btn");
    
    // Disable all options once clicked to secure accuracy
    allButtons.forEach(btn => btn.disabled = true);

    if (index === correctIdx) {
        selectedBtn.classList.add("correct");
        score++;
    } else {
        selectedBtn.classList.add("wrong");
        // Show correct answer to user
        allButtons[correctIdx].classList.add("correct");
    }

    // Scroll automatically to show the next button and Refresh Ads views
    nextButton.classList.remove("hidden-btn");
    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
}

nextButton.addEventListener("click", () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < quizData.length) {
        loadQuestion();
        // Monetization Strategy: Force layout rendering to push ad network refreshing
        if(typeof googletag !== 'undefined') { googletag.pubads().refresh(); } 
    } else {
        showResults();
    }
});

function showResults() {
    quizBox.classList.add("hidden");
    resultBox.classList.remove("hidden");
    
    // Custom Purvanchal Titles based on scores
    if (score === quizData.length) {
        resultText.innerText = `Aapka score: ${score}/${quizData.length}! Mubarak ho, aap hi Purvanchal ke Akhandanand Tripathi (Kaleen Bhaiya) hain! 👑`;
    } else if (score >= 3) {
        resultText.innerText = `Aapka score: ${score}/${quizData.length}! Aap Munna Bhaiya hain, thodi aur mehnat karo gaddi mil jayegi! 🔥`;
    } else {
        resultText.innerText = `Aapka score: ${score}/${quizData.length}! Shuruat se edits dekho King of Purvanchal par, abhi aap boht kamzor hain! 💀`;
    }
}

// Initialize the quiz on page load
startQuiz();