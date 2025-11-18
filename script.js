function checkAnswer() {
    const userAnswer = document.getElementById("answer").value.trim();

    if (userAnswer === "22") {
        feedback("✅ Correct! JavaScript treats 2 + '2' as string concatenation.");
    } 
    else if (userAnswer === "4") {
        feedback("❌ Almost! But because '2' is a string, JavaScript concatenates instead of adding.");
    }
    else {
        feedback("❌ Incorrect. Try again!");
    }
}

function feedback(message) {
    document.getElementById("feedback").innerHTML = message;
}
