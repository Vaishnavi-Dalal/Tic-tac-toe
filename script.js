let board = Array(9).fill(""); // Array to track board state
let gameActive = true; // Track if the game is active

function makeMove(cell) {
  const index = cell.id.charAt(1) - 1; // Get cell number from ID (e.g., b1 -> 0)

  if (board[index] === "" && gameActive) {
    // Check if cell is empty and game is active
    board[index] = "X"; // User plays as 'X'
    cell.value = "X";
    cell.disabled = true; // Disable cell after marking

    const winner = checkWinner(); // Check for winner after user's move
    if (winner) {
      endGame(winner);
      return; // Exit if game is over
    }

    // Computer's turn
    document.getElementById("result").innerText = "Computer's turn...";
    setTimeout(computerMove, 1000); // Delay for the computer's move
  }
}

function computerMove() {
  const emptyCells = board
    .map((val, index) => (val === "" ? index : null))
    .filter((val) => val !== null);

  if (emptyCells.length > 0) {
    const randomIndex = Math.floor(Math.random() * emptyCells.length); // Randomly choose an empty cell
    const moveIndex = emptyCells[randomIndex];

    board[moveIndex] = "0"; // Computer plays as '0'
    const cell = document.getElementById(`b${moveIndex + 1}`);
    cell.value = "0"; // Update the cell
    cell.disabled = true; // Disable the cell

    const winner = checkWinner(); // Check for winner after computer's move
    if (winner) {
      endGame(winner);
    } else {
      document.getElementById("result").innerText = "Player X's turn.";
    }
  }
}

function checkWinner() {
  const winningCombos = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8], // Rows
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8], // Columns
    [0, 4, 8],
    [2, 4, 6], // Diagonals
  ];

  for (const combo of winningCombos) {
    const [a, b, c] = combo;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a]; // Return the winning player ('X' or '0')
    }
  }

  // Check for tie
  if (!board.includes("")) {
    return "tie"; // Indicate a tie
  }

  return null; // Return null if the game continues
}

function endGame(winner) {
  gameActive = false; // Stop the game if there's a winner or a tie

  if (winner !== "tie") {
    document.getElementById("result").innerText = `Player ${winner} wins!`;
    document.getElementById("loser").innerText = `Player ${
      winner === "X" ? "0" : "X"
    } lost!`;
  } else {
    document.getElementById("result").innerText = "It's a tie!";
    document.getElementById("loser").innerText = ""; // Clear loser message on tie
  }

  disableAllCells(); // Disable all cells if the game is over
}

function disableAllCells() {
  for (let i = 1; i <= 9; i++) {
    document.getElementById(`b${i}`).disabled = true;
  }
}

function resetGame() {
  board.fill(""); // Reset the board state
  document.getElementById("result").innerText = "Player X's turn.";
  document.getElementById("loser").innerText = "";
  gameActive = true; // Reset game active state

  for (let i = 1; i <= 9; i++) {
    const cell = document.getElementById(`b${i}`);
    cell.value = "";
    cell.disabled = false;
  }
}
