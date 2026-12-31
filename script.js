
// ===================================
// SOLAR SYSTEM EXPLORER
// ===================================


// STEP 1: DISPLAY PLANET DETAILS

const solarSystem = document.getElementById("solar-system");

function displayPlanets() {

    if (!solarSystem) return;

    solarSystem.innerHTML = "";

    planets.forEach(planet => {

        const planetCard = document.createElement("div");

        planetCard.className = "planet-card";

        planetCard.innerHTML = `
            <div class="planet-circle"
                 style="background-color: ${planet.colour}">
            </div>

            <h3>${planet.name}</h3>
            <p>${planet.type}</p>
            <p>Distance: ${planet.distanceAU} AU</p>
            <p>Moons: ${planet.moons}</p>

            <button onclick="showPlanetDetails(${planet.id})">
                View Details
            </button>
        `;

        solarSystem.appendChild(planetCard);

    });

}


// STEP 2: SHOW PLANET INFORMATION

function showPlanetDetails(id) {

    const planet = planets.find(p => p.id === id);

    if (!planet) return;

    alert(
        "Planet: " + planet.name +
        "\nType: " + planet.type +
        "\nDiameter: " + planet.diameterKm + " km" +
        "\nMass: " + planet.massKg +
        "\nDistance from Sun: " + planet.distanceAU + " AU" +
        "\nOrbital Period: " + planet.orbitalPeriodDays + " days" +
        "\nDay Length: " + planet.dayLengthHours + " hours" +
        "\nMoons: " + planet.moons +
        "\nTemperature: " + planet.meanTempC + " °C" +
        "\nGravity: " + planet.gravity +
        "\nAtmosphere: " + planet.atmosphere +
        "\n\nFun Fact: " + planet.facts
    );

}


// STEP 3: ORBIT SPEED CONTROL

const orbits = document.querySelectorAll(".orbit");

const pauseBtn = document.getElementById("pauseBtn");
const speedStatus = document.getElementById("speedStatus");

const baseSpeeds = [4, 7, 10, 15, 25, 35, 45, 55];

let isPaused = false;


function changeSpeed(speed) {

    isPaused = false;

    orbits.forEach((orbit, index) => {

        orbit.style.animationDuration =
            (baseSpeeds[index] / speed) + "s";

        orbit.style.animationPlayState = "running";

    });

    if (pauseBtn) {
        pauseBtn.textContent = "Pause";
    }

    if (speedStatus) {
        speedStatus.textContent =
            "Current Speed: " + speed + "×";
    }

}


// STEP 4: PAUSE AND RESUME

if (pauseBtn) {

    pauseBtn.addEventListener("click", function() {

        isPaused = !isPaused;

        orbits.forEach(orbit => {

            orbit.style.animationPlayState =
                isPaused ? "paused" : "running";

        });

        this.textContent = isPaused ? "Resume" : "Pause";

    });

}


// STEP 5: DISTANCE VIEW CONTROL

const orbitContainer = document.querySelector(".orbit-container");

const compressedBtn = document.getElementById("compressedBtn");
const expandedBtn = document.getElementById("expandedBtn");
const distanceStatus = document.getElementById("distanceStatus");


if (compressedBtn && expandedBtn && orbitContainer) {

    compressedBtn.addEventListener("click", function() {

        orbitContainer.classList.remove("expanded");

        if (distanceStatus) {
            distanceStatus.textContent =
                "Current View: Compressed";
        }

    });


    expandedBtn.addEventListener("click", function() {

        orbitContainer.classList.add("expanded");

        if (distanceStatus) {
            distanceStatus.textContent =
                "Current View: Expanded";
        }

    });

}


// STEP 6: PLANET TOUR

let tourIndex = 0;
let tourTimer = null;

const tourPlanetName = document.getElementById("tourPlanetName");
const tourPlanetInfo = document.getElementById("tourPlanetInfo");

const startTourBtn = document.getElementById("startTourBtn");
const nextTourBtn = document.getElementById("nextTourBtn");
const stopTourBtn = document.getElementById("stopTourBtn");


function showTourPlanet() {

    const planet = planets[tourIndex];

    if (!planet || !tourPlanetName || !tourPlanetInfo) return;

    tourPlanetName.textContent = planet.name;

    tourPlanetInfo.textContent =
        planet.name + " is a " + planet.type +
        ". It is " + planet.distanceAU +
        " AU from the Sun. It has " + planet.moons +
        " known moons. " + planet.facts;

}


function finishTour() {

    clearInterval(tourTimer);

    if (tourPlanetName) {
        tourPlanetName.textContent = "Tour Completed!";
    }

    if (tourPlanetInfo) {
        tourPlanetInfo.textContent =
            "You have explored all eight planets!";
    }

    if (startTourBtn) startTourBtn.disabled = false;
    if (nextTourBtn) nextTourBtn.disabled = true;
    if (stopTourBtn) stopTourBtn.disabled = true;

}


function startTour() {

    clearInterval(tourTimer);

    tourIndex = 0;

    showTourPlanet();

    if (startTourBtn) startTourBtn.disabled = true;
    if (nextTourBtn) nextTourBtn.disabled = false;
    if (stopTourBtn) stopTourBtn.disabled = false;

    tourTimer = setInterval(function() {

        if (tourIndex < planets.length - 1) {

            tourIndex++;
            showTourPlanet();

        } else {

            finishTour();

        }

    }, 5000);

}


function stopTour() {

    clearInterval(tourTimer);

    if (tourPlanetName) {
        tourPlanetName.textContent = "Tour Stopped";
    }

    if (tourPlanetInfo) {
        tourPlanetInfo.textContent =
            "Click Start Tour to explore again.";
    }

    if (startTourBtn) startTourBtn.disabled = false;
    if (nextTourBtn) nextTourBtn.disabled = true;
    if (stopTourBtn) stopTourBtn.disabled = true;
}


function nextTourPlanet() {

    clearInterval(tourTimer);

    if (tourIndex < planets.length - 1) {

        tourIndex++;
        showTourPlanet();

        tourTimer = setInterval(function() {

            if (tourIndex < planets.length - 1) {

                tourIndex++;
                showTourPlanet();

            } else {

                finishTour();

            }

        }, 5000);

    } else {

        finishTour();

    }

}


if (startTourBtn) {
    startTourBtn.addEventListener("click", startTour);
}

if (nextTourBtn) {
    nextTourBtn.addEventListener("click", nextTourPlanet);
}

if (stopTourBtn) {
    stopTourBtn.addEventListener("click", stopTour);
}


// STEP 7: PLANET COMPARISON

const planetOne = document.getElementById("planetOne");
const planetTwo = document.getElementById("planetTwo");

const compareBtn = document.getElementById("compareBtn");
const comparisonResult = document.getElementById("comparisonResult");


function loadPlanetOptions() {

    if (!planetOne || !planetTwo) return;

    planets.forEach(planet => {

        const option1 = document.createElement("option");

        option1.value = planet.id;
        option1.textContent = planet.name;

        const option2 = document.createElement("option");

        option2.value = planet.id;
        option2.textContent = planet.name;

        planetOne.appendChild(option1);
        planetTwo.appendChild(option2);

    });

    planetTwo.value = "3";

}


function comparePlanets() {

    if (!planetOne || !planetTwo || !comparisonResult) return;

    const first = planets.find(
        p => p.id == planetOne.value
    );

    const second = planets.find(
        p => p.id == planetTwo.value
    );

    if (!first || !second) return;

    if (first.id === second.id) {

        comparisonResult.textContent =
            "Please select two different planets.";

        return;

    }

    comparisonResult.innerHTML = `

        <div class="comparison-card">

            <h3>${first.name} vs ${second.name}</h3>

            <p>
                <b>Diameter:</b>
                ${first.diameterKm.toLocaleString()} km
                vs
                ${second.diameterKm.toLocaleString()} km
            </p>

            <p>
                <b>Distance from Sun:</b>
                ${first.distanceAU} AU
                vs
                ${second.distanceAU} AU
            </p>

            <p>
                <b>Temperature:</b>
                ${first.meanTempC} °C
                vs
                ${second.meanTempC} °C
            </p>

            <p>
                <b>Number of Moons:</b>
                ${first.moons}
                vs
                ${second.moons}
            </p>

            <p>
                <b>Gravity:</b>
                ${first.gravity} m/s²
                vs
                ${second.gravity} m/s²
            </p>

        </div>

    `;

}


if (compareBtn) {
    compareBtn.addEventListener("click", comparePlanets);
}

loadPlanetOptions();


// STEP 8: SOLAR SYSTEM QUIZ

const quizQuestions = [

    {
        question: "Which is the largest planet?",
        options: ["Earth", "Mars", "Jupiter", "Venus"],
        answer: "Jupiter",
        explanation: "Jupiter is the largest planet in our Solar System."
    },

    {
        question: "Which planet is known as the Red Planet?",
        options: ["Mercury", "Mars", "Saturn", "Neptune"],
        answer: "Mars",
        explanation: "Mars is called the Red Planet because of its reddish surface."
    },

    {
        question: "Which planet is the hottest?",
        options: ["Mercury", "Venus", "Earth", "Jupiter"],
        answer: "Venus",
        explanation: "Venus is the hottest planet because of its strong greenhouse effect."
    },

    {
        question: "Which planet has beautiful rings?",
        options: ["Earth", "Mars", "Saturn", "Mercury"],
        answer: "Saturn",
        explanation: "Saturn is famous for its large and beautiful ring system."
    },

    {
        question: "Which planet is farthest from the Sun?",
        options: ["Uranus", "Jupiter", "Saturn", "Neptune"],
        answer: "Neptune",
        explanation: "Neptune is the eighth and farthest planet from the Sun."
    },

    {
        question: "Which planet has the most moons in this project dataset?",
        options: ["Earth", "Jupiter", "Saturn", "Mars"],
        answer: "Saturn",
        explanation: "According to this project's dataset, Saturn has the highest moon count."
    }

];


let currentQuestion = 0;
let score = 0;

const questionElement = document.getElementById("question");
const answerOptions = document.getElementById("answerOptions");
const quizFeedback = document.getElementById("quizFeedback");
const quizScore = document.getElementById("quizScore");

const startQuizBtn = document.getElementById("startQuizBtn");
const nextQuestionBtn = document.getElementById("nextQuestionBtn");


function showQuestion() {

    if (!questionElement || !answerOptions ||
        !quizFeedback || !nextQuestionBtn) return;

    const q = quizQuestions[currentQuestion];

    questionElement.textContent = q.question;

    answerOptions.innerHTML = "";

    quizFeedback.textContent = "";

    nextQuestionBtn.disabled = true;

    q.options.forEach(option => {

        const button = document.createElement("button");

        button.textContent = option;

        button.addEventListener("click", function() {

            checkAnswer(option);

        });

        answerOptions.appendChild(button);

    });

}


function checkAnswer(selectedAnswer) {

    const correctAnswer = quizQuestions[currentQuestion].answer;
    const explanation = quizQuestions[currentQuestion].explanation;

    const allButtons = answerOptions.querySelectorAll("button");

    allButtons.forEach(button => {

        button.disabled = true;

        if (button.textContent.trim() === correctAnswer) {

            // CORRECT ANSWER - GREEN
            button.style.setProperty("background", "#087f46", "important");
            button.style.setProperty("color", "white", "important");
            button.style.setProperty("border", "3px solid #35ff9b", "important");
            button.style.setProperty("box-shadow", "0 0 20px #35ff9b", "important");

        }

        if (button.textContent.trim() === selectedAnswer &&
            selectedAnswer !== correctAnswer) {

            // WRONG ANSWER - RED
            button.style.setProperty("background", "#a51d32", "important");
            button.style.setProperty("color", "white", "important");
            button.style.setProperty("border", "3px solid #ff596b", "important");
            button.style.setProperty("box-shadow", "0 0 20px #ff596b", "important");

        }

    });

    if (selectedAnswer === correctAnswer) {

        score++;

        quizFeedback.textContent = "✓ Correct! " + explanation;
        quizFeedback.style.color = "#35ff9b";

    } else {

        quizFeedback.textContent =
            "✗ Incorrect! Correct answer: " +
            correctAnswer + ". " + explanation;

        quizFeedback.style.color = "#ff596b";

    }

    quizScore.textContent =
        "Score: " + score + " / " + quizQuestions.length;

    nextQuestionBtn.disabled = false;

}


function startQuiz() {

    currentQuestion = 0;
    score = 0;

    if (quizScore) {
        quizScore.textContent = "Score: 0";
    }

    if (startQuizBtn) {
        startQuizBtn.disabled = true;
    }

    if (startQuizBtn) {
        startQuizBtn.textContent = "Quiz Started";
    }

    showQuestion();

}


function nextQuestion() {

    currentQuestion++;

    if (currentQuestion < quizQuestions.length) {

        showQuestion();

    } else {

        questionElement.textContent = "Quiz Completed!";

        answerOptions.innerHTML = "";

        quizFeedback.textContent =
            "Well done! You completed the Solar System Quiz.";

        quizScore.textContent =
            "Final Score: " + score + " / " + quizQuestions.length;

        nextQuestionBtn.disabled = true;

        startQuizBtn.disabled = false;

        startQuizBtn.textContent = "Restart Quiz";

    }

}


if (startQuizBtn) {
    startQuizBtn.addEventListener("click", startQuiz);
}

if (nextQuestionBtn) {
    nextQuestionBtn.addEventListener("click", nextQuestion);
}


// STEP 9: KEYBOARD ACCESSIBILITY

const orbitPlanets = document.querySelectorAll(".orbit-planet");

orbitPlanets.forEach(planet => {

    planet.addEventListener("keydown", function(event) {

        if (event.key === "Enter" || event.key === " ") {

            event.preventDefault();

            const planetId = Number(this.dataset.planetId);

            showPlanetDetails(planetId);

        }

    });

});


// LOAD PLANETS

displayPlanets();


// ===================================
// STEP 10: PAGE NAVIGATION
// ===================================

function showPage(pageId) {
const pages = [
    "home",
    "explore",
    "compare",
    "quiz",
    "tour",
    "thank-you",
    "documentation"
];

    pages.forEach(function(id) {

        const page = document.getElementById(id);

        if (page) {
            page.classList.remove("active-page");
        }

    });

    const selectedPage = document.getElementById(pageId);

    if (selectedPage) {
        selectedPage.classList.add("active-page");
    }

    window.scrollTo(0, 0);

    // Resize 3D Solar System when Explore opens

    if (pageId === "explore") {

        setTimeout(function() {

            if (window.resizeSolarSystem) {
                window.resizeSolarSystem();
            }

        }, 200);

    }

}

// ===================================
// STEP 11: NAVIGATION MENU
// ===================================

document.querySelectorAll("nav a").forEach(function(link) {

    link.addEventListener("click", function(event) {

        const href = this.getAttribute("href");

        // Allow PDF links to open normally
        if (href.endsWith(".pdf")) {
            return;
        }

        event.preventDefault();

        const pageId = href.substring(1);

        showPage(pageId);

    });

});



// STEP 12: EXPLORE NOW BUTTON

const exploreBtn = document.getElementById("exploreBtn");

if (exploreBtn) {

    exploreBtn.addEventListener("click", function() {

        showPage("explore");

    });

}


// SHOW HOME PAGE FIRST

showPage("home");
