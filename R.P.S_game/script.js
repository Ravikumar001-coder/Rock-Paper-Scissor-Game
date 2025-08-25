let playerScore = 0;
let computerScore = 0;

const choices = document.querySelectorAll('.choice');
let msg = document.getElementById('message');

const genCompChoice = () => {
    const randNum = Math.floor(Math.random() * 3);
    switch (randNum) {
        case 0:
            return 'rock';
        case 1:
            return 'paper';
        case 2:
            return 'scissors';
    }

};

const playGame = (playerChoice) => {
    console.log("player choice: ", playerChoice);
    const computerChoice = genCompChoice();
    console.log("computer choice: ", computerChoice);
if ( playerChoice === computerChoice ) {
    drawGame ();
}else if (
    (playerChoice === 'rock' && computerChoice === 'scissors') ||
    (playerChoice === 'paper' && computerChoice === 'rock') ||
    (playerChoice === 'scissors' && computerChoice === 'paper')
) {
    playerScore++;
    updateScore();
    showMessage("You win!");
    msg.style.color = "green";
}else {
    computerScore++;
    updateScore();
    showMessage("You lose!");
    msg.style.color = "red";
}

};
const updateScore = () => {
    document.getElementById('player-score').textContent = playerScore;
    document.getElementById('computer-score').textContent = computerScore;
};
const drawGame = () => {
    showMessage("It's a draw!");
    msg.style.color = "blue";
};
const showMessage = (message) => {
    document.getElementById('message').textContent = message;
};

choices.forEach(choice => {
    console.log(choice);
    choice.addEventListener('click', () => {
        const playerChoice = choice.getAttribute('id');
        console.log("clicked, you selected ", playerChoice);
        playGame(playerChoice);
    });
});
