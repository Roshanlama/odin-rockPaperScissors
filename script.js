// Function Declaration
function getComputerChoice() {
  let randomNumber = Math.floor(Math.random() * 3);
  if (randomNumber > 1) {
    return "Scissors";
  } else if (randomNumber < 1) {
    return "Rock";
  } else if (randomNumber == 1) {
    return "Paper";
  }
}

//
function getHumanChoice() {
  let humanChoice = prompt("Please input your choices");
  return humanChoice.toLowerCase();
}

// Game Logic
let humanScore = 0;
let computerScore = 0;
function playRound(humanChoice, computerChoice) {
  console.log("Human's choice is::", humanChoice);
  console.log("Computers choice is::", computerChoice);
  if (
    (computerChoice === "Paper" && humanChoice === "scissors") ||
    (computerChoice === "Scissors" && humanChoice === "rock") ||
    (computerChoice === "Rock" && humanChoice === "paper")
  ) {
    humanScore = humanScore + 1;
    // console.log(
    //   "Human won.",
    //   `Human's Score is ${humanScore}. Machine score is ${computerScore}`
    // );
  } else if (
    (computerChoice === "Paper" && humanChoice === "rock") ||
    (computerChoice === "Scissors" && humanChoice === "paper") ||
    (computerChoice === "Rock" && humanChoice === "scissors")
  ) {
    computerScore = computerScore + 1;
    // console.log(
    //   "Machine wins",
    //   `Human's Score is ${humanScore}. Machine score is ${computerScore}`
    // );
  } else {
    console.log("Its a draw");
  }
}

function playGame() {
  for (let i = 0; i < 5; i++) {
    playRound(getHumanChoice(), getComputerChoice());
  }

  console.log(humanScore, computerScore);
  if (humanScore > computerScore) {
    console.log("Human Wins");
  } else if (computerScore > humanScore) {
    console.log("Machine Wins");
  } else {
    console.log("It's a draw.");
  }
}
playGame();
