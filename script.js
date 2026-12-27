// grabbing everything I need from the page
const startButton = document.getElementById("start-btn");
const gamePage = document.getElementById("game-page");
const homePage = document.getElementById("home-page");
const getReadyPage = document.getElementById("get-ready-page");
const resultsPage = document.getElementById("results-page");
const beginButton = document.getElementById("begin-btn");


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
}

 async function startCamera() {
    const camera = document.querySelector("#camera-preview");

    const stream = await navigator.mediaDevices.getUserMedia({
        video: true
    });

    camera.srcObject = stream;
 }

const cameraButton = document.querySelector("#camera-btn");

cameraButton.addEventListener("click", startCamera);

function showResults() {
    gamePage.classList.add("hidden");
    resultsPage.classList.remove("hidden");
}

startButton.addEventListener("click", showPreparation);
beginButton.addEventListener("click", startGame);

// mini roadmap
// adding an entering animation to the home page

