
const rockButton = document.getElementById("rock-button")
const paperButton = document.getElementById("paper-button")
const scissorsButton = document.getElementById("scissors-button")
const replayButton = document.getElementById("replay-button")
const scoreBoard = document.getElementById("score")

let userScore = 0
let computerScore = 0

const playerPoints = document.getElementById("player-points")
const computerPoints = document.getElementById("computer-points")
const log = document.getElementById("log-message")

rockButton.addEventListener("click", () => playRound("rock", getComputerChoice()))
paperButton.addEventListener("click", () => playRound("paper", getComputerChoice()))
scissorsButton.addEventListener("click", () => playRound("scissors", getComputerChoice()))
replayButton.addEventListener("click", () => resetGame())


function getComputerChoice(){
    let computerChoice = Math.floor(Math.random()*3)

    if(computerChoice === 0){
        return "rock"
    } else if (computerChoice === 1){
        return "paper"
    } else if (computerChoice === 2){
        return "scissors"
    }
}

function playRound(userChoice, computerChoice){


    if(userChoice === computerChoice){
        logMessage("It's a tie.")
        return;
    }
    if(
        computerChoice === "rock" && userChoice === "paper" ||
        computerChoice === "paper" && userChoice === "scissors" ||
        computerChoice === "scissors" && userChoice === "rock"
    ){
        userScore++
        logMessage("You won this round!")
    }else {
        computerScore++
        logMessage("The computer won this round.")

    }

    updateScore()

    if (checkEndGame()) return;


}

function logMessage(message){
    log.textContent = message
}

function updateScore(){
    playerPoints.textContent = `👱:    ${userScore}`
    computerPoints.textContent = `${computerScore}    :🤖`

}


function checkEndGame(){
    if(userScore === 5 || computerScore === 5){
        const message = userScore > computerScore ? `End of game. You won` : `End of game. Computer won`
        logMessage(message)
        disableButtons(true)
        replayButton.style.visibility = "visible";
        return true;
    }
    return false;
}

function resetGame(){
    userScore = 0
    computerScore = 0
    updateScore()
    disableButtons(false)
    logMessage("First to win 5 rounds wins. Best of luck.")
    replayButton.style.visibility = "hidden";

}

function disableButtons(disabled){
    rockButton.disabled = disabled
    paperButton.disabled = disabled
    scissorsButton.disabled = disabled
}


updateScore()


