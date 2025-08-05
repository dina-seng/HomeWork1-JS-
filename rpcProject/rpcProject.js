const choices = ["Rock", "Paper", "Scissors"];

let playerIndex = Math.floor(Math.random() * 3);
let computerIndex = Math.floor(Math.random() * 3);

let playerChoice = choices[playerIndex];
let computerChoice = choices[computerIndex];

let message = "Player Chose : " + playerChoice +" | "+ " Computer Chose : " +  computerChoice + " So ";

if (playerChoice == computerChoice){
    message += "It's a Tie!";
}else if(
    (playerChoice === "Rock" && computerChoice === "Scissors") || 
    (playerChoice === "Paper" && computerChoice === "Rock") ||
    (playerChoice === "Scissors" && computerChoice === "Paper")
){
    message += "Player Wins!!!";
}else{
    message += "Computer Wins!!!";
}

console.log(message);