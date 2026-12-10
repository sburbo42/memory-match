# Memory Match

A memory card matching game built with HTML, CSS, and JavaScript.

**Live site:** https://sburbo42.github.io/memory-match/

![Screenshot of the Memory Match game](screenshot.png)

## Features

- 16 cards (8 pairs) shuffled into a new layout every game
- Flip two cards at a time; matches stay face up, non-matches flip back after a second
- Move counter and timer that starts on your first click
- Win message showing your total moves
- Restart button for a fresh, reshuffled board
- Responsive board that fits phone screens
- Keyboard accessible: Tab between cards and press Enter to flip

## Built With

- HTML
- CSS (Grid, transitions)
- JavaScript (event delegation, setTimeout, setInterval)

## How It Works

The cards are shuffled with the Fisher-Yates algorithm, then added to the page with JavaScript. A single click listener on the board handles every card. The game tracks the first and second card flipped each turn, compares their symbols, and locks the board while non-matching cards flip back.

## What I Learned

- Writing guard clauses to stop a function early when a click shouldn't count
- Building a grid layout with CSS Grid and adding animation with transitions
- How the Fisher-Yates shuffle works and why it shuffles fairly

## Future Improvements

- Difficulty levels with more cards
- Custom card artwork