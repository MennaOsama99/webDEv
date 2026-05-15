// Tic-Tac-Toe Game Logic
let board = ['', '', '', '', '', '', '', '', ''];
let currentPlayer = 'X';
let gameActive = true;
const winPatterns = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
];

const gameBoard = document.getElementById('gameBoard');
const statusMessage = document.getElementById('statusMessage');
const resetBtn = document.getElementById('resetBtn');

function createBoard() {
    gameBoard.innerHTML = '';
    for (let i = 0; i < board.length; i++) {
        const cell = document.createElement('div');
        cell.classList.add('cell');
        cell.setAttribute('data-index', i);
        cell.textContent = board[i];
        cell.addEventListener('click', (function(index) {
            return function() { handleCellClick(index); };
        })(i));
        gameBoard.appendChild(cell);
    }
}

function handleCellClick(index) {
    if (board[index] !== '' || !gameActive) return;
    board[index] = currentPlayer;
    updateCellUI(index);
    const winner = checkWinner();
    const isDraw = checkDraw();
    if (winner) {
        statusMessage.textContent = 'Player ' + currentPlayer + ' wins!';
        gameActive = false;
        highlightWinningCells(winner);
        return;
    }
    if (isDraw) {
        statusMessage.textContent = 'It is a draw!';
        gameActive = false;
        return;
    }
    currentPlayer = (currentPlayer === 'X') ? 'O' : 'X';
    statusMessage.textContent = 'Player ' + currentPlayer + '\'s turn';
}

function updateCellUI(index) {
    const cells = document.querySelectorAll('.cell');
    cells[index].textContent = board[index];
}

function checkWinner() {
    for (let pattern of winPatterns) {
        const [a, b, c] = pattern;
        if (board[a] !== '' && board[a] === board[b] && board[a] === board[c]) {
            return pattern;
        }
    }
    return null;
}

function checkDraw() {
    return board.every(cell => cell !== '');
}

function highlightWinningCells(winningPattern) {
    const cells = document.querySelectorAll('.cell');
    for (let idx of winningPattern) {
        cells[idx].classList.add('winner-highlight');
    }
}

function resetGame() {
    for (let i = 0; i < board.length; i++) {
        board[i] = '';
    }
    currentPlayer = 'X';
    gameActive = true;
    statusMessage.textContent = 'Player X\'s turn';
    createBoard();
}

resetBtn.addEventListener('click', resetGame);
createBoard();