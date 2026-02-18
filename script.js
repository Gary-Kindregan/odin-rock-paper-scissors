function getComputerChoice() {
  switch (Math.floor(Math.random() * 3)) {
    case 0:
      return "rock";
    case 1:
      return "paper";
    case 2:
      return "scissors";
  }
}

function getHumanChoice() {
  return prompt("Rock, Paper or Scissors?");
}

function playGame() {
  let humanScore = 0;
  let computerScore = 0;

  function playRound(humanChoice, computerChoice) {
    // console.log to check accuracy of final score
    console.log(
      `Human Choice is ${humanChoice} and Computer Choice is ${computerChoice}`,
    );

    if (humanChoice === computerChoice) {
      return;
    }

    switch (computerChoice) {
      case "rock":
        humanChoice === "paper" ? humanScore++ : computerScore++;
        return;
      case "paper":
        humanChoice === "scissors" ? humanScore++ : computerScore++;
        return;
      case "scissors":
        humanChoice === "rock" ? humanScore++ : computerScore++;
        return;
    }
  }

  for (let i = 0; i < 5; i++) {
    playRound(getHumanChoice().toLowerCase(), getComputerChoice());
  }

  if (computerScore > humanScore) {
    console.log("Computer Wins!");
  } else if (computerScore === humanScore) {
    console.log("Draw!");
  } else {
    console.log("Human Wins!");
  }
}

playGame();
