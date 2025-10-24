/*
Step 2: Write the logic to get the computer choice

PSEUDOCODE:
CREATE a randomly generated number between 0 and 1(exclusive). The generated number will be assigned rock, paper, and scissors 
given if they satisfy the following conditions. 
    a. less than 1/3 = rock
    b. less than 2/3 greater than 1/3 = paper
    c. greater than 2/3 = scissors
Return the computer generated choice
*/


function getComputerChoice() {
    let number = Math.random();
    let choice;
    
    if (number < 1/3) {
        choice = "rock"
    } else if (number < 2/3) {
        choice = "paper"
    } else {
        choice = "scissors"
    }
    
    return choice
}

/*
Step 3: Write the logic to get the human choice
PSEUDOCODE:
Let user decide between rock, paper, and scissors. Store the choice in a local variable.
Assume that the user-generated answer is correct and satisfies the program's restrictions.
*/

function getHumanChoice() {
    let choice = prompt("Rock, paper, scissors, shoot!")
    return choice
}


/*
Step 4: Declare the players score variables

Create two new variables named humanScore and computerScore in the global scope.
Initialize those variables with the value of 0.
*/

/*

Step 5: Write the logic to play a single round

Your game will be played round by round. You will write a function that takes the human and computer player choices as arguments, plays a single round, increments the round winner’s score and logs a winner announcement.

Create a new function named playRound.
Define two parameters for playRound: humanChoice and computerChoice. Use these two parameters to take the human and computer choices as arguments.
Make your function’s humanChoice parameter case-insensitive so that players can input “rock”, “ROCK”, “RocK”, or other variations.
Write the code for your playRound function to console.log a string value representing the round winner, such as: “You lose! Paper beats Rock”.
Increment the humanScore or computerScore variable based on the round winner.
*/

/*
Step 6: Write the logic to play the entire game

Your game will play 5 rounds. You will write a function named playGame that calls playRound to play 5 rounds, keeps track of the scores and declares a winner at the end.

*/

function playGame(){
    function playRound (humanChoice, computerChoice) {
        // Assuming no existing knowledge of other Javascript concepts and just making use of CONDITIONAL STATEMENTS...
        // first if statement is to check all instances of human winning.
        humanChoice = humanChoice.toLowerCase()
        if ((humanChoice === "rock" && computerChoice === "scissors") || 
        (humanChoice === "paper" && computerChoice === "rock") || 
        (humanChoice === "scissors" && computerChoice === "paper")) {
            humanScore += 1;
            console.log(`You win! ${humanChoice} beats ${computerChoice}`)
        } else if (humanChoice !== computerChoice) {
            computerScore += 1;
            console.log(`You lose! ${computerChoice} beats ${humanChoice}`)
        } else {
            console.log(`Tie! You both chose ${computerChoice}`)
        }
    }
    let humanScore = 0;
    let computerScore = 0;
    
    for (let i = 5; i > 0; i--) {
        let humanSelection = getHumanChoice()
        let computerSelection = getComputerChoice()
        playRound(humanSelection, computerSelection)
    }

    // Check if the human or computer has won the 5-round bout.
    if (humanScore > computerScore) {
        console.log("Humanity has proven itself the victor!")
    } else if (humanScore < computerScore) {
        console.log("The computer has prevailed.")
    } else {
        console.log("The tide favours neither. Till next time...")
    }
}

playGame()