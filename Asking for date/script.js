// =========================
// GET ELEMENTS
// =========================

const noButton =
    document.getElementById("noButton");

const yesButton =
    document.getElementById("yesButton");

const questionCard =
    document.getElementById("questionCard");

const successCard =
    document.getElementById("successCard");

const restartButton =
    document.getElementById("restartButton");

const confettiContainer =
    document.getElementById("confettiContainer");


// =========================
// NO BUTTON SETTINGS
// =========================

const escapeDistance = 120;


// =========================
// MOVE NO BUTTON
// =========================

function moveNoButton() {

    const buttonRect =
        noButton.getBoundingClientRect();


    const buttonWidth =
        buttonRect.width;

    const buttonHeight =
        buttonRect.height;


    // Get viewport dimensions

    const screenWidth =
        window.innerWidth;

    const screenHeight =
        window.innerHeight;


    // Maximum allowed positions

    const maxX =
        screenWidth -
        buttonWidth -
        20;

    const maxY =
        screenHeight -
        buttonHeight -
        20;


    // Generate random position

    const randomX =
        Math.random() *
        maxX;

    const randomY =
        Math.random() *
        maxY;


    // Move button

    noButton.style.position =
        "fixed";

    noButton.style.left =
        randomX + "px";

    noButton.style.top =
        randomY + "px";

}


// =========================
// CURSOR DETECTION
// =========================

document.addEventListener(
    "mousemove",
    function(event) {

        const rect =
            noButton.getBoundingClientRect();


        // Center of NO button

        const buttonCenterX =
            rect.left +
            rect.width / 2;


        const buttonCenterY =
            rect.top +
            rect.height / 2;


        // Distance between
        // cursor and button

        const distanceX =
            event.clientX -
            buttonCenterX;


        const distanceY =
            event.clientY -
            buttonCenterY;


        const distance =
            Math.sqrt(
                distanceX * distanceX +
                distanceY * distanceY
            );


        // If cursor gets close

        if (
            distance <
            escapeDistance
        ) {

            moveNoButton();

        }

    }
);


// =========================
// MOBILE TOUCH
// =========================

noButton.addEventListener(
    "touchstart",
    function(event) {

        event.preventDefault();

        moveNoButton();

    }
);


// =========================
// YES BUTTON
// =========================

yesButton.addEventListener(
    "click",
    function() {

        // Hide question

        questionCard.style.display =
            "none";


        // Show success

        successCard.style.display =
            "block";


        // Start confetti

        createConfetti();

    }
);


// =========================
// CONFETTI
// =========================

function createConfetti() {

    // Clear old confetti

    confettiContainer.innerHTML =
        "";


    // Create 100 pieces

    for (
        let i = 0;
        i < 100;
        i++
    ) {

        const confetti =
            document.createElement(
                "div"
            );


        confetti.classList.add(
            "confetti"
        );


        // Random horizontal position

        confetti.style.left =
            Math.random() *
            100 +
            "%";


        // Random color

        const colors = [

            "#ff416c",

            "#ff4b2b",

            "#ff9a9e",

            "#ffd700",

            "#ff69b4",

            "#8a2be2"

        ];


        confetti.style.backgroundColor =
            colors[
                Math.floor(
                    Math.random() *
                    colors.length
                )
            ];


        // Random animation duration

        confetti.style.animationDuration =

            Math.random() *
            2 +
            2 +
            "s";


        // Random delay

        confetti.style.animationDelay =

            Math.random() *
            1 +
            "s";


        confettiContainer.appendChild(
            confetti
        );

    }

}


// =========================
// RESTART
// =========================

restartButton.addEventListener(
    "click",
    function() {

        // Hide success

        successCard.style.display =
            "none";


        // Show question

        questionCard.style.display =
            "block";


        // Reset NO button

        noButton.style.position =
            "relative";

        noButton.style.left =
            "auto";

        noButton.style.top =
            "auto";


        // Remove confetti

        confettiContainer.innerHTML =
            "";

    }
);