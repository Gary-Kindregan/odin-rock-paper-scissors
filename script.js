function getComputerSelection() {
  switch (Math.floor(Math.random() * 3)) {
    case 0:
      return "rock";
    case 1:
      return "paper";
    case 2:
      return "scissors";
  }
}

let playerScore = 0;
let computerScore = 0;
let draws = 0;

function playRound() {
  let playerSelection = prompt("Rock, Paper or Scissors?");
  let computerSelection = getComputerSelection();

  if (playerSelection === computerSelection) {
    draws++;
  } else {
    switch (playerSelection) {
      case "rock":
        computerSelection === "scissors" ? playerScore++ : computerScore++;
        break;
      case "paper":
        computerSelection === "rock" ? playerScore++ : computerScore++;
        break;
      case "scissors":
        computerSelection === "paper" ? playerScore++ : computerScore++;
        break;
    }
  }

  alert(
    `Computer Selection: ${computerSelection}\tPlayer Selection: ${playerSelection}\n
    Computer Score: ${computerScore}\tPlayer Score: ${playerScore}\n
    Draws: ${draws}`,
  );
}

for (let i = 0; i < 5; i++) {
  playRound();
}
