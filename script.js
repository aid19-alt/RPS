// 1. Select all the elements we need to change or listen to
const scorePlayer = document.getElementById('player-score');
const scoreComputer = document.getElementById('computer-score');
const handPlayer = document.getElementById('player-hand');
const handComputer = document.getElementById('computer-hand');
const resultMessage = document.getElementById('result-message');

const rockBtn = document.getElementById('rock');
const paperBtn = document.getElementById('paper');
const scissorsBtn = document.getElementById('scissors');

// 2. State (Variables that change)
let playerScore = 0;
let computerScore = 0;

// 3. Logic to get Computer Choice
function getComputerChoice() {
    const choices = ['🪨', '📄', '✂️'];
    const randomIndex = Math.floor(Math.random() * 3);
    return choices[randomIndex];
}

// 4. The Core Logic: Who won?
function determineWinner(player, computer) {
    if (player === computer) {
        return 'draw';
    }

    if (
        (player === '🪨' && computer === '✂️') ||
        (player === '📄' && computer === '🪨') ||
        (player === '✂️' && computer === '📄')
    ) {
        return 'player';
    } else {
        return 'computer';
    }
}

// 5. Play Round Function
function playRound(playerChoice) {
    const computerChoice = getComputerChoice();

    // Update the visual hands
    handPlayer.textContent = playerChoice;
    handComputer.textContent = computerChoice;

    // Figure out who won
    const winner = determineWinner(playerChoice, computerChoice);

    // Update Result Text & Score
    if (winner === 'player') {
        resultMessage.textContent = "You Win! 🎉";
        resultMessage.style.color = "#4caf50"; // Green
        playerScore++;
        scorePlayer.textContent = playerScore;
    } else if (winner === 'computer') {
        resultMessage.textContent = "You Lose! 💀";
        resultMessage.style.color = "#f44336"; // Red
        computerScore++;
        scoreComputer.textContent = computerScore;
    } else {
        resultMessage.textContent = "It's a Draw! 🤝";
        resultMessage.style.color = "white";
    }
}

// 6. Connect Buttons to Logic
rockBtn.addEventListener('click', () => playRound('🪨'));
paperBtn.addEventListener('click', () => playRound('📄'));
scissorsBtn.addEventListener('click', () => playRound('✂️'));

// 7. Reset Game Logic
const resetBtn = document.getElementById('reset-btn');

resetBtn.addEventListener('click', () => {
    // Reset Variables
    playerScore = 0;
    computerScore = 0;

    // Reset Screen Text
    scorePlayer.textContent = '0';
    scoreComputer.textContent = '0';
    handPlayer.textContent = '❔';
    handComputer.textContent = '❔';
    resultMessage.textContent = "Choose your weapon!";
    resultMessage.style.color = "white"; // Reset color
});

console.log("Game Logic Loaded! Click a button to test.");
