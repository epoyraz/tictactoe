const board = document.getElementById('board');
const status = document.getElementById('status');
const restartBtn = document.getElementById('restart');
const cells = document.querySelectorAll('.cell');

const WINNING_COMBOS = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
];

let currentPlayer = 'X';
let gameBoard = Array(9).fill(null);
let gameOver = false;

cells.forEach(cell => cell.addEventListener('click', handleClick));
restartBtn.addEventListener('click', restartGame);

function handleClick(e) {
  const index = e.target.dataset.index;
  if (gameBoard[index] || gameOver) return;

  gameBoard[index] = currentPlayer;
  e.target.textContent = currentPlayer;
  e.target.classList.add(currentPlayer.toLowerCase());

  const winCombo = checkWin();
  if (winCombo) {
    gameOver = true;
    status.textContent = `Player ${currentPlayer} wins!`;
    winCombo.forEach(i => cells[i].classList.add('winner'));
    return;
  }

  if (gameBoard.every(cell => cell !== null)) {
    gameOver = true;
    status.textContent = "It's a draw!";
    return;
  }

  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
  status.textContent = `Player ${currentPlayer}'s turn`;
}

function checkWin() {
  for (const combo of WINNING_COMBOS) {
    const [a, b, c] = combo;
    if (gameBoard[a] && gameBoard[a] === gameBoard[b] && gameBoard[a] === gameBoard[c]) {
      return combo;
    }
  }
  return null;
}

function restartGame() {
  gameBoard = Array(9).fill(null);
  currentPlayer = 'X';
  gameOver = false;
  status.textContent = "Player X's turn";
  cells.forEach(cell => {
    cell.textContent = '';
    cell.className = 'cell';
  });
}
