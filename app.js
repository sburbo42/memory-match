const symbols = ["🍎", "🍌", "🍇", "🍓", "🍒", "🍍", "🥝", "🍑"];
const cards = [...symbols, ...symbols];
const board = document.getElementById("board");
const movesDisplay = document.getElementById("moves");
const message = document.getElementById("message");

let firstCard = null;
let secondCard = null;
let lockBoard = false;
let moves = 0;
let matches = 0;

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
        <div class="card" data-symbol="${symbol}">
            <span class="symbol">${symbol}</span>
        </div>
        `).join("");
}

function checkForMatch() {
    moves++;
    movesDisplay.textContent = moves;
    
    if (firstCard.dataset.symbol === secondCard.dataset.symbol) {
        matches++;
        if (matches === symbols.length) {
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

board.addEventListener("click", (event) => {
    const card = event.target.closest(".card");

    if (!card || lockBoard || card.classList.contains("flipped")) return;

    card.classList.add("flipped");

    if (!firstCard) {
        firstCard = card;
        return;
    }

    secondCard = card;
    checkForMatch();
});

createBoard();