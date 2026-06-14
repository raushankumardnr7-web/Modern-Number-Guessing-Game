// ==============================
// 🎯 Number Guessing Game JS
// ==============================


// Generate random number between 1 and 50
let randomNumber = Math.floor(Math.random() * 50) + 1;


// Total attempts
let attemptsLeft = 10;


// Selecting elements
const guessInput = document.getElementById("guessInput");
const guessBtn = document.getElementById("guessBtn");
const message = document.getElementById("message");
const attemptsDisplay = document.getElementById("attempts");
const restartBtn = document.getElementById("restartBtn");


// ==============================
// 🎮 Check Guess Function
// ==============================

guessBtn.addEventListener("click", function () {

    let userGuess = Number(guessInput.value);


    // Input validation
    if (
        userGuess < 1 ||
        userGuess > 50 ||
        guessInput.value === ""
    ) {

        message.innerHTML =
            "⚠️ Please enter a number between 1 and 50";

        message.style.color = "yellow";

        return;
    }


    // Correct guess
    if (userGuess === randomNumber) {

        message.innerHTML =
            "🎉 Congratulations! You guessed the correct number.";

        message.style.color = "#00ff00";


        endGame();

        return;
    }


    // Wrong guess
    attemptsLeft--;


    attemptsDisplay.innerHTML = attemptsLeft;


    // Give hint
    if (userGuess < randomNumber) {

        message.innerHTML =
            "📈 Too low! Try a bigger number.";

        message.style.color = "#00ffff";

    } 
    
    
    else {

        message.innerHTML =
            "📉 Too high! Try a smaller number.";

        message.style.color = "#ff6666";

    }


    // Check attempts finished
    if (attemptsLeft === 0) {

        message.innerHTML =
            `❌ Game Over! The correct number was ${randomNumber}`;

        message.style.color = "red";


        endGame();
    }


    // Clear input
    guessInput.value = "";
});




// ==============================
// 🚫 End Game Function
// ==============================

function endGame() {

    guessBtn.disabled = true;

    guessInput.disabled = true;

}




// ==============================
// 🔄 Restart Game
// ==============================

restartBtn.addEventListener("click", function () {


    // Generate new random number
    randomNumber =
        Math.floor(Math.random() * 50) + 1;


    // Reset attempts
    attemptsLeft = 10;


    attemptsDisplay.innerHTML = attemptsLeft;


    // Reset messages
    message.innerHTML =
        "🎯 New game started! You have 10 attempts.";

    message.style.color = "white";


    // Enable input & button
    guessBtn.disabled = false;

    guessInput.disabled = false;


    // Clear input
    guessInput.value = "";


    // Focus input
    guessInput.focus();

});
