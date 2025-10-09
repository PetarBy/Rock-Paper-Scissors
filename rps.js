function getRandomInt(max){
    return Math.floor(Math.random() * max)
}

function getHumanChoice(){
    let choice = prompt("Choose your fighter, summoner:");
    return choice.toLowerCase();
}

//console.log(getHumanChoice())

function getComputerChoice(){
    let a = getRandomInt(3)
    if (a === 0){
        return "rock";
    }
    else if (a === 1){
        return "paper";
    }
    else{
        return "scissors";
    }
}

//console.log(getComputerChoice())


let humanScore = 0;
let computerScore = 0;


function game(){
    function playRound(humanChoice, computerChoice){
        let human = humanChoice.toLowerCase();
        if (human === computerChoice){
            return "It's a tie!"
        }
        else if ((human === "rock" && computerChoice === "scissors") || (human === "paper" && computerChoice === "rock") || (human === "scissors" && computerChoice === "paper")){
            humanScore += 1;
            return "You win! " +humanChoice + " beats " + computerChoice;
        }
        else {
            computerScore += 1;
            return "You lose! " + computerChoice + " beats " + humanChoice;
        }
    }
    /*
    for (let i = 0; i < 5; i++){
        let humanChoice = getHumanChoice();
        let computerChoice = getComputerChoice();
        console.log(playRound(humanChoice, computerChoice));
        console.log("Human: " + humanScore + " Computer: " + computerScore);
    }
    */
    const rockButton = document.getElementById("rock");
    const paperButton = document.getElementById("paper");
    const scissorsButton = document.getElementById("scissors");
    const resultDiv = document.getElementById("result");
    const scoreDiv = document.getElementById("score");
    function updateDisplay(message){
        resultDiv.textContent = message;
        scoreDiv.textContent = "Human: " + humanScore + " Computer: " + computerScore;
    }

    function results(){
        if (humanScore === 5){
            return "You are the grand winner!";
        }
        else if (computerScore === 5){
            return "The computer is the grand winner!";
        }
    }

    function resetScores(){
        humanScore = 0;
        computerScore = 0;
    }


    rockButton.addEventListener('click', function(){
        let humanChoice = "rock";
        let computerChoice = getComputerChoice();
        let message = playRound(humanChoice, computerChoice);
        updateDisplay(message);
        if (humanScore === 5 || computerScore === 5){
            updateDisplay(results());
            resetScores();
        }
    })

    paperButton.addEventListener('click', function(){
        let humanChoice = "paper";
        let computerChoice = getComputerChoice();
        let message = playRound(humanChoice, computerChoice);
        updateDisplay(message);
        if (humanScore === 5 || computerScore === 5){
            updateDisplay(results());
            resetScores();
        }
    })

    scissorsButton.addEventListener('click', function(){
        let humanChoice = "scissors";
        let computerChoice = getComputerChoice();
       let message = playRound(humanChoice, computerChoice);
        updateDisplay(message);
        if (humanScore === 5 || computerScore === 5){
            updateDisplay(results());
            resetScores();
        }
    })

}
game()