
let keepGoing = true
let userScore
let computerScore

function getComputerChoice(){
    let computerChoice = Math.floor(Math.random()*3)

    if(computerChoice === 0){
        console.log("c: rock")
        return "rock"
    } else if (computerChoice === 1){
        console.log("c: paper")
        return "paper"
    } else if (computerChoice === 2){
        console.log("c: scissors")
        return "scissors"
    }

}

function getUserChoice(){
    let userChoice = prompt(`Choose an option:
                                    rock
                                    paper
                                    scissors
                                    `).toLowerCase()
    console.log('u: '+userChoice)
    return userChoice
}

function playRound(userChoice, computerChoice){

    if(userChoice === computerChoice){
        alert(`It's a tie!
                    TOTAL SCORE
            User ${userScore} x ${computerScore} Computer 
            `)
        return;
    }
    if(
        computerChoice === "rock" && userChoice === "paper" ||
        computerChoice === "paper" && userChoice === "scissors" ||
        computerChoice === "scissors" && userChoice === "rock"
    ){
        userScore++
        alert(`${userChoice} beats ${computerChoice}, you win this round
                        TOTAL SCORE
                User ${userScore} x ${computerScore} Computer 
            `)
    }else if (userChoice === "rock" && computerChoice === "paper" ||
        userChoice === "paper" && computerChoice === "scissors" ||
        userChoice === "scissors" && computerChoice === "rock"
    ){
        computerScore++
        alert(`${computerChoice} beats ${userChoice}, you lose this round
                    TOTAL SCORE
            User ${userScore} x ${computerScore} Computer 
            `)
    }

}

function playGame(){
    userScore = 0
    computerScore = 0
    for(let i = 1; i <= 5; i++){
        let computerChoice = getComputerChoice()
        let userChoice = getUserChoice()
        playRound(userChoice, computerChoice)
    }
    if(computerScore > userScore){
        alert("Game Over! You lose the game")
    }else if(userScore > computerScore){
        alert("Congratulations! You won the game!")
    }else{
        alert("It's a tie!")
    }
}

while(keepGoing){
    playGame()
    keepGoing = confirm("Do you want to play again?")
}

