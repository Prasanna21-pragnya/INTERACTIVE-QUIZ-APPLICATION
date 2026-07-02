// ===============================
// QUIZMASTER - PART 1
// VARIABLES + 30 QUESTIONS
// ===============================

let currentLevel = [];
let currentQuestion = 0;
let score = 0;
let timer;
let timeLeft = 15;

// ===============================
// EASY QUESTIONS
// ===============================

const easyQuestions = [

{
question:"What does HTML stand for?",
options:[
"Hyper Text Markup Language",
"Home Tool Markup Language",
"Hyper Tool Machine Language",
"Hyper Text Main Language"
],
answer:"Hyper Text Markup Language"
},

{
question:"Which language is used for styling webpages?",
options:[
"HTML",
"CSS",
"Python",
"Java"
],
answer:"CSS"
},

{
question:"Which tag creates a hyperlink?",
options:[
"a tag",
"h1 tag",
"p tag",
"img tag"
],
answer:"a tag"
},

{
question:"What is 5 × 6?",
options:[
"30",
"25",
"35",
"40"
],
answer:"30"
},

{
question:"Which planet is known as the Red Planet?",
options:[
"Mars",
"Earth",
"Venus",
"Jupiter"
],
answer:"Mars"
},

{
question:"What is the capital of India?",
options:[
"New Delhi",
"Mumbai",
"Chennai",
"Kolkata"
],
answer:"New Delhi"
},

{
question:"What does CPU stand for?",
options:[
"Central Processing Unit",
"Computer Power Unit",
"Control Processing Unit",
"Central Program Utility"
],
answer:"Central Processing Unit"
},

{
question:"Largest ocean in the world?",
options:[
"Pacific Ocean",
"Atlantic Ocean",
"Indian Ocean",
"Arctic Ocean"
],
answer:"Pacific Ocean"
},

{
question:"Which company developed JavaScript?",
options:[
"Netscape",
"Google",
"Apple",
"Microsoft"
],
answer:"Netscape"
},

{
question:"JavaScript comments begin with?",
options:[
"//",
"##",
"%%",
"&&"
],
answer:"//"
}

];

// ===============================
// MEDIUM QUESTIONS
// ===============================

const mediumQuestions = [

{
question:"Which method converts JSON into an object?",
options:[
"JSON.parse()",
"JSON.stringify()",
"parseJSON()",
"convertJSON()"
],
answer:"JSON.parse()"
},

{
question:"15² equals?",
options:[
"225",
"125",
"250",
"200"
],
answer:"225"
},

{
question:"Which CSS property changes text color?",
options:[
"color",
"font",
"text",
"background"
],
answer:"color"
},

{
question:"Which keyword creates a block-scoped variable?",
options:[
"let",
"var",
"define",
"new"
],
answer:"let"
},

{
question:"Output of 2 + '2' ?",
options:[
"22",
"4",
"Error",
"undefined"
],
answer:"22"
},

{
question:"Which HTML tag displays images?",
options:[
"img",
"image",
"picture",
"src"
],
answer:"img"
},

{
question:"React was created by?",
options:[
"Facebook",
"Google",
"Netflix",
"Amazon"
],
answer:"Facebook"
},

{
question:"Which protocol secures websites?",
options:[
"HTTPS",
"HTTP",
"FTP",
"SMTP"
],
answer:"HTTPS"
},

{
question:"Which data structure follows FIFO?",
options:[
"Queue",
"Stack",
"Tree",
"Graph"
],
answer:"Queue"
},

{
question:"JavaScript was created in?",
options:[
"1995",
"1990",
"2000",
"1985"
],
answer:"1995"
}

];

// ===============================
// HARD QUESTIONS
// ===============================

const hardQuestions = [

{
question:"Binary Search complexity is?",
options:[
"O(log n)",
"O(n)",
"O(n²)",
"O(1)"
],
answer:"O(log n)"
},

{
question:"Which React hook manages state?",
options:[
"useState()",
"useEffect()",
"useRef()",
"useMemo()"
],
answer:"useState()"
},

{
question:"What is a closure in JavaScript?",
options:[
"Function with access to outer scope",
"Loop",
"Array",
"Object"
],
answer:"Function with access to outer scope"
},

{
question:"Which keyword immediately stops a loop?",
options:[
"break",
"continue",
"stop",
"exit"
],
answer:"break"
},

{
question:"Result of typeof null ?",
options:[
"object",
"null",
"undefined",
"string"
],
answer:"object"
},

{
question:"Which database is NoSQL?",
options:[
"MongoDB",
"MySQL",
"Oracle",
"PostgreSQL"
],
answer:"MongoDB"
},

{
question:"API stands for?",
options:[
"Application Programming Interface",
"Application Program Internet",
"Advanced Program Interface",
"Application Protocol Interface"
],
answer:"Application Programming Interface"
},

{
question:"Which sorting algorithm is usually fastest?",
options:[
"Quick Sort",
"Bubble Sort",
"Insertion Sort",
"Selection Sort"
],
answer:"Quick Sort"
},

{
question:"DOM stands for?",
options:[
"Document Object Model",
"Data Object Model",
"Document Output Method",
"Data Output Model"
],
answer:"Document Object Model"
},

{
question:"TypeScript was developed by?",
options:[
"Microsoft",
"Google",
"Meta",
"Apple"
],
answer:"Microsoft"
}

];

// ===============================
// PART 1 ENDS HERE
// ===============================
// ===============================
// QUIZMASTER - PART 2
// FUNCTIONS
// ===============================

function showLevels(){

document.getElementById("welcome-screen")
.classList.remove("active");

document.getElementById("level-screen")
.classList.add("active");

}

function showLevelsAgain(){

document.getElementById("result-screen")
.classList.remove("active");

document.getElementById("level-screen")
.classList.add("active");

}

function startQuiz(level){

if(level === "easy"){
currentLevel = easyQuestions;
}

else if(level === "medium"){
currentLevel = mediumQuestions;
}

else{
currentLevel = hardQuestions;
}

currentQuestion = 0;
score = 0;

document.getElementById("level-screen")
.classList.remove("active");

document.getElementById("quiz-screen")
.classList.add("active");

loadQuestion();

}

// ===============================
// LOAD QUESTION
// ===============================

function loadQuestion(){

clearInterval(timer);

timeLeft = 15;

startTimer();

const q = currentLevel[currentQuestion];

document.getElementById("question-number")
.innerText =
`Question ${currentQuestion + 1} of ${currentLevel.length}`;

document.getElementById("question")
.innerText = q.question;

let optionsHTML = "";

q.options.forEach(option => {

optionsHTML += `
<button class="option"
onclick="checkAnswer('${option}')">
${option}
</button>
`;

});

document.getElementById("options")
.innerHTML = optionsHTML;

document.getElementById("progress-bar")
.style.width =
((currentQuestion + 1) /
currentLevel.length) * 100 + "%";

}

// ===============================
// TIMER
// ===============================

function startTimer(){

document.getElementById("timer")
.innerText = timeLeft;

timer = setInterval(() => {

timeLeft--;

document.getElementById("timer")
.innerText = timeLeft;

if(timeLeft <= 0){

clearInterval(timer);

document.getElementById("feedback")
.innerHTML =
"⏰ Time's Up!";

setTimeout(() => {

document.getElementById("feedback")
.innerHTML = "";

nextQuestion();

},1000);

}

},1000);

}

// ===============================
// ANSWER CHECK
// ===============================

function checkAnswer(answer){

clearInterval(timer);

if(answer ===
currentLevel[currentQuestion].answer){

score++;

document.getElementById("feedback")
.innerHTML =
"✅ Correct!";

}
else{

document.getElementById("feedback")
.innerHTML =
"❌ Incorrect!";

}

setTimeout(() => {

document.getElementById("feedback")
.innerHTML = "";

nextQuestion();

},1000);

}

// ===============================
// NEXT QUESTION
// ===============================

function nextQuestion(){

currentQuestion++;

if(currentQuestion <
currentLevel.length){

loadQuestion();

}
else{

showResult();

}

}

// ===============================
// RESULT PAGE
// ===============================

function showResult(){

document.getElementById("quiz-screen")
.classList.remove("active");

document.getElementById("result-screen")
.classList.add("active");

let stars = "";

if(score === 10){
stars = "⭐⭐⭐⭐⭐";
}
else if(score === 9){
stars = "⭐⭐⭐⭐";
}
else if(score === 8){
stars = "⭐⭐⭐";
}
else if(score === 7){
stars = "⭐⭐";
}
else if(score === 6){
stars = "⭐";
}

document.getElementById("stars")
.innerText = stars;

// ===============================
// CERTIFICATE MESSAGE
// ===============================

let message = "";

if(score === 10){

message =
"Outstanding! Your knowledge is impressive.";

}
else if(score === 9){

message =
"Excellent Work! You are very close to perfection.";

}
else if(score === 8){

message =
"Great Job! Your understanding is strong.";

}
else if(score === 7){

message =
"Good Performance! Keep learning and improving.";

}
else if(score === 6){

message =
"Nice Effort! A little more practice will make you even better.";

}
else{

message =
"Learning is a journey, not a destination.";

}

document.getElementById("result-message")
.innerText = message;

document.getElementById("score")
.innerText =
`Score: ${score}/${currentLevel.length}`;

// ===============================
// CONFETTI FOR PERFECT SCORE
// ===============================

if(score === 10){

confetti({

particleCount: 200,

spread: 120,

origin: {
y: 0.6
}

});

}

}

// ===============================
// RESTART QUIZ
// ===============================

function restartQuiz(){

location.reload();

}

// ===============================
// END OF SCRIPT
// ===============================