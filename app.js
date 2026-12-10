const symbols = ["🎢", "🎡", "🎠", "🏰", "🎆", "🎈", "🍿", "🎟️"];
const cards = [...symbols, ...symbols];
const board = document.getElementById("board");
const movesDisplay = document.getElementById("moves");
const message = document.getElementById("message");
const timerDisplay = document.getElementById("timer");
const restartBtn = document.getElementById("restart-btn");

let firstCard = null;
let secondCard = null;
let lockBoard = false;
let moves = 0;
let matches = 0;
let seconds = 0;
let timerInterval = null;

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function createBoard() {
    shuffle(cards);
    board.innerHTML = cards.map(symbol => `
        <button class="card" data-symbol="${symbol}">
        <span class="symbol">${symbol}</span>
        </button>
        `).join("");
}

function checkForMatch() {
    moves++;
    movesDisplay.textContent = moves;
    
    if (firstCard.dataset.symbol === secondCard.dataset.symbol) {
        matches++;
        if (matches === symbols.length) {
            stopTimer();
            message.textContent = `Congratulations! You found all matches in ${moves} moves.`;
        }
        resetTurn();
    }
    else {
        lockBoard = true;

        setTimeout(() => {
            firstCard.classList.remove("flipped");
            secondCard.classList.remove("flipped");
            resetTurn();
        }, 1000);
    }
}

function resetTurn() {
    firstCard = null;
    secondCard = null;
    lockBoard = false;
}

function startTimer() {
    if (timerInterval) return;

    timerInterval = setInterval(() => {
        seconds++;
        timerDisplay.textContent = seconds;
    }, 1000);
}

function stopTimer() {
    clearInterval(timerInterval);
    timerInterval = null;
}

function restartGame() {
    if (lockBoard) return;

    stopTimer();
    seconds = 0;
    moves = 0;
    matches = 0;

    message.textContent = "";
    timerDisplay.textContent = seconds;
    movesDisplay.textContent = moves;

    resetTurn();
    createBoard();
}

board.addEventListener("click", (event) => {
    const card = event.target.closest(".card");

    if (!card || lockBoard || card.classList.contains("flipped")) return;

    startTimer();

    card.classList.add("flipped");

    if (!firstCard) {
        firstCard = card;
        return;
    }

    secondCard = card;
    checkForMatch();
});

restartBtn.addEventListener("click", restartGame);

createBoard();