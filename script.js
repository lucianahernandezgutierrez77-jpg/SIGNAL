// grabbing everything I need from the page
const startButton = document.getElementById("start-btn");
const gamePage = document.getElementById("game-page");
const homePage = document.getElementById("home-page");
const getReadyPage = document.getElementById("get-ready-page");
const resultsPage = document.getElementById("results-page");
const beginButton = document.getElementById("begin-btn");
const answerInput = document.querySelector("#answer-input");

const riddles = [
    [ // level 1
        {
            question: "I have keys but no locks. What am I?",
            answer: "KEYBOARD",
        }
    ],

    [ // level 2 
        {
            question: "I have hands but cannot clap. What am I?",
            answer: "CLOCK",
        }

    ],

    [ // level 3
        {
            question: "I get wetter the more I dry. What am I?",
            answer: "TOWEL"
        }
    ],

    [
        {

        }
    ],

];


// this function will start the game when the start button is clicked
function showPreparation() {
    homePage.classList.add("hidden");
    getReadyPage.classList.remove("hidden");
    // show intructions for 30 seconds before showing the begin button
    setTimeout(() => {
        beginButton.classList.remove("hidden");
        // quit all content and show only the button
    }, 0.5 * 100); // 30 seconds, I will propably add a video with instructions 
}

function startGame() {
    getReadyPage.classList.add("hidden");
    gamePage.classList.remove("hidden");
    showRiddle();
}

let currentRiddle = 0;
let currentLevel = 0;

function showRiddle() {
    document.querySelector("#level").textContent  = "Level " +
    (currentLevel + 1);

    document.querySelector("#riddle-question").textContent =
    riddles[currentLevel][currentRiddle].question;
}

function nextRiddle() {
    currentRiddle++;

    if (currentRiddle < riddles[currentLevel].length) {
        showRiddle();
    } else {
        currentLevel++;
        currentRiddle = 0;

        if (currentLevel < riddles.length) {
            showRiddle();
        } else {
        document.querySelector("#riddle-question").textContent = " completed :)"
    }
}

}

document.querySelector("#next-riddle").addEventListener("click", nextRiddle);


 async function startCamera() {
    
    const camera = document.querySelector("#camera-preview");

    const stream = await navigator.mediaDevices.getUserMedia({
        video: true
    });

    camera.srcObject = stream;

    cameraButton.classList.add("hidden");
 }

const cameraButton = document.querySelector("#camera-btn");

cameraButton.addEventListener("click", startCamera);

function checkAnswer() {
    const answer = answerInput.value.toUpperCase();
    const correctAnswer = riddles[currentLevel][currentRiddle].answer;

    let correctLetters = "";

    for (let i = 0; i < answer.length; i++) {
        if (answer[i] === correctAnswer[i]) {
            correctLetters += answer[i];
        } else {
         break;
        }
    }

    answerInput.value = correctLetters;
    displayAnswer();

    if (correctLetters === correctAnswer) {
        answerInput.value = "";
        displayAnswer();
        nextRiddle();
    }
}

answerInput.addEventListener("input", checkAnswer);

function displayAnswer() {
    const letters = document.querySelector("#letters");

    letters.innerHTML = "";

    for (let letter of answerInput.value) {
        const box = document.createElement("span");
        box.textContent = letter;
        letters.appendChild(box);
    }

    }



function showResults() {
    gamePage.classList.add("hidden");
    resultsPage.classList.remove("hidden");
}

startButton.addEventListener("click", showPreparation);
beginButton.addEventListener("click", startGame);

// mini roadmap
// adding an entering animation to the home page


// introduction js

const scenes = document.querySelectorAll(".story-scene");
const observer = new IntersectionObserver(function(entries){

     entries.forEach(function(entry) {

        if (entry.isIntersecting) {
            const content = entry.target.querySelector(".scene-content");

            content.classList.add("show");
        }

    });
},{
    threshold: 0.5
});

scenes.forEach(function(scene){
    observer.observe(scene);
});
