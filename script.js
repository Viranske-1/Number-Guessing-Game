let randomNumber;
let chances = 3;

function startGame() {
    const range = Number(document.getElementById("range").value);

    if (range <= 0) {
        alert("Enter a valid range!");
        return;
    }

    randomNumber = Math.floor(Math.random() * (range + 1));
    chances = 3;

    document.getElementById("chances").innerText = chances;
    document.getElementById("message").innerText = "";
    document.getElementById("guess").value = "";
    document.getElementById("guess").disabled = false;

    document.getElementById("rangeBox").style.display = "none";
    document.getElementById("gameBox").style.display = "block";
}

function checkGuess() {
    const guessInput = document.getElementById("guess");
    const guess = Number(guessInput.value);
    const msg = document.getElementById("message");

    if (guessInput.value === "") {
        alert("Enter a number!");
        return;
    }

    // ✅ WIN
    if (guess === randomNumber) {
        msg.innerText = "🎉 You WON! New game starting...";
        endAndRestart();
        return;
    }

    chances--;
    document.getElementById("chances").innerText = chances;

    if (chances > 0) {
        msg.innerText = guess < randomNumber
            ? "⬆️ Too LOW!"
            : "⬇️ Too HIGH!";
    } else {
        msg.innerText = "❌ Game Over! Number was " + randomNumber;
        endAndRestart();
    }

    guessInput.value = "";
}

function endAndRestart() {
    document.getElementById("guess").disabled = true;

    setTimeout(() => {
        document.getElementById("range").value = "";
        document.getElementById("rangeBox").style.display = "block";
        document.getElementById("gameBox").style.display = "none";
    }, 2000); // ⏳ 2 seconds pause
}
