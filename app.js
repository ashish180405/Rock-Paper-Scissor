let userScore = 0;
let NewCompScore = 0;
const choices = document.querySelectorAll(".choice");
const msg = document.getElementById("msg");
const playerScore = document.getElementById("player");
const DisplayScore = document.getElementById("comp");

const genCompChoice = () => {
    const options = ["rock", "paper", "scissors"];
    const randNum = Math.floor(Math.random()*3);
    return options[randNum];
}

const showWinner = (userWin) => {
    if(userWin){
        userScore++;
        playerScore.innerText = userScore;
        msg.innerText = "Congrats! You Win";
        msg.style.backgroundColor = "green";
    }else{
        NewCompScore++;
        DisplayScore.innerText = NewCompScore;
        msg.innerText = "You Loose!";
        msg.style.backgroundColor = "red";
    }
}

const draw = () => {
    msg.innerText = "Match Draw!";
    msg.style.backgroundColor = "#081b31";
}

const playGame = (userChoice) => {
    const compChoice = genCompChoice();

    if(userChoice === compChoice){
        draw();
    }else{
        let userWin = true;
        if(userChoice === "rock"){
            userWin = compChoice === "paper" ? false : true;
        }else if(userChoice === "paper"){
            userWin = compChoice === "rock" ? true : false;
        }else{
            userWin = compChoice === "paper" ? true : false;
        }

        showWinner(userWin);
    }
}

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    })
})