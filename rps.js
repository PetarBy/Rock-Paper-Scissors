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
    for (let i = 0; i < 5; i++){
        let humanChoice = getHumanChoice();
        let computerChoice = getComputerChoice();
        console.log(playRound(humanChoice, computerChoice));
        console.log("Human: " + humanScore + " Computer: " + computerScore);
    }
}

game()