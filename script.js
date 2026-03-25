var a = Math.random();
var randomnumber = Math.floor((a * 10) + 1);
console.log(randomnumber);
var Score1 = 10;
var timeLeft = 60;
var timer;

var gameover = false;

function checking() {
    var guessnumber = document.getElementById("num1");
    var answer = document.getElementById("result");
    var Score = document.getElementById("num2");
    var restart = document.getElementById("restart");


    document.getElementById("checkBtn").style.transform = "scale(0.9)";
    setTimeout(() => {
        document.getElementById("checkBtn").style.transform = "scale(1)";
    }, 100);



    var enterednumber = Number(guessnumber.value);

    if (enterednumber < 1 || enterednumber > 10) {
        answer.textContent = "⚠️ Enter number between 1-10";
        return;
    }
    if (gameover) return;

    if (enterednumber == randomnumber) {
        console.log("right");
        answer.textContent = "🎉 right";
        answer.className = "correct";
        clearInterval(timer);
        alert("you are winnnnn!")
        document.getElementById("checkBtn").disabled = true;
    }
    else {
        console.log("wrong");
        answer.textContent = "❌ wrong";
        answer.className = "wrong";
        Score1 = Score1 - 1;
        Score.textContent = "Score: " + Score1;

        if (enterednumber > randomnumber) {
            answer.textContent = "📉 Too high!";
        } else {
            answer.textContent = "📈 Too low!";
        }

        if (Score1 == 0) {
            console.log("Game over");
            gameover = true;
            alert("game over bro!");
            document.getElementById("checkBtn").disabled = true;
        }
    }
    guessnumber.value = "";

}

function restarting() {
    randomnumber = Math.floor(Math.random() * 10) + 1;
    score = 10;
    gameover = false;

    clearInterval(timer);
    timeLeft = 60;

    document.getElementById("timer").textContent = "Time: 10";
    document.getElementById("num2").textContent = "Score: 10";
    document.getElementById("result").textContent = "Game restarted!";
    document.getElementById("result").className = "";
    document.getElementById("num1").value = "";
    document.getElementById("checkBtn").disabled = false;

    startTimer();
}

function startTimer() {
    timer = setInterval(function () {
        timeLeft--;
        document.getElementById("timer").textContent = "Time: " + timeLeft;

        if (timeLeft === 0) {
            clearInterval(timer);
            document.getElementById("result").textContent = "⏰ Time's up!";
            document.getElementById("result").className = "wrong";
            document.getElementById("checkBtn").disabled = true;
            gameover = true;
        }
    }, 1000);
}

startTimer();