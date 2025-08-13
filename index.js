                                  // Rock, Paper, Scissors Game

// first we need to get the computer's choice which is choosen randomly
function getcomputerchoice() {
  let computer_choice = ["rock", "paper", "scissors"];
  let computer_result = Math.floor(Math.random() * computer_choice.length);
  return computer_choice[computer_result];

}
console.log(getcomputerchoice());


// then we need to get the human's choice which is chosen by the user
function gethumanchoice(){
    let human_choice = prompt("Enter your choice: rock, paper, or scissors");
    return human_choice;
}
console.log(gethumanchoice());


// ||
// after that we need score board to keep track of the scores although it is 0 it wil be updated as the game
// / progresses 
let human_score = 0
let computer_score = 0

const rockArt = `
    _______
---'   ____)
      (_____)
      (_____)
      (____)
---.__(___)
`;

const paperArt = `
    _______
---'   ____)____
          ______)
          _______)
         _______)
---.__________)
`;

const scissorsArt = `
    _______
---'   ____)____
          ______)
       __________)
      (____)
---.__(___)
`;
// now we need to compare the choices and determine the winner
// we will use a custom function called playround  to do this
function playround (humanChoice,computerChoice){
   
    if (humanChoice === computerChoice) {
        console.log("It's a tie!");
    } else if (
        (humanChoice === "rock" && computerChoice === "scissors") || 
        (humanChoice === "paper" && computerChoice === "rock")|| 
        (humanChoice === "scissors" && computerChoice === "paper")
    ) {
        human_score++;
        alert("You win! Your score: " + human_score + ", Computer score: " + computer_score);
    } else {
        computer_score++;
        alert("You lose! Your score: " + human_score + ", Computer score: " + computer_score);
    }    
}

function getArt(choice) {
    if (choice === "rock") return rockArt;
    if (choice === "paper") return paperArt;
    if (choice === "scissors") return scissorsArt;
    return "";
}

// finally we can call the playround function with the human's and computer's choices
playround(gethumanchoice(), getcomputerchoice());

async function playgame() {
    for (let i = 0; i < 5; i++) {
        const humanChoice = gethumanchoice();
        const computerChoice = getcomputerchoice();
        alert(`You chose: ${humanChoice}\n${getArt(humanChoice)}`);
        alert(`The computer chose: ${computerChoice}\n${getArt(computerChoice)}`);
        alert(`The computer chose: ${computerChoice }\nYou chose: ${humanChoice}`);
        playround(humanChoice, computerChoice);
        console.log('-----------------------------');
    }
    alert(`Final scores:\nYou: ${human_score}\nComputer: ${computer_score}`);
}
 
playgame();
// for (let i = 0; i <= 5; i++) {
//   playround(); // Call the function in each iteration
// }