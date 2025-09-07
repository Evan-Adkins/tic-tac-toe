const gameStateDisplay = document.querySelector(".game-state");
const cells = document.querySelectorAll(".cell");
const restartBtn = document.querySelector(".game-restart");


let isGameActive = true;
let currentPlayer = "X";
//Update from typing out a full blank array js equivalent to emmet "div*9"
let gameCells = Array(9).fill("");


const winMessage = () => `${currentPlayer} has won!`;
const tieMessage = () => `The game ends in a draw!`;
const playerTurnMessage = () => `It is ${currentPlayer}'s turn`;


const possibleWins = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
    [0, 4, 8], [2, 4, 6]             // diagonals
];


gameStateDisplay.textContent = playerTurnMessage();


const updateCell = (cell, index) => {
    gameCells[index] = currentPlayer;
    cell.textContent = currentPlayer;
};

const switchPlayer = () => {
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    gameStateDisplay.textContent = playerTurnMessage();
};

const checkWinner = () => {
    //`.some()` will return true if at least one winning combination is found
    //.some def here: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/some
    const hasWinner = possibleWins.some(([a, b, c]) => 
        //cheking on game cells. I need to see if the combo of cells are not empty AND are equal
        gameCells[a] && gameCells[a] === gameCells[b] && gameCells[a] === gameCells[c]
    );

    if (hasWinner) {
        //get the win message
        gameStateDisplay.textContent = winMessage();
        //stop game
        isGameActive = false;
        return true;
    }

    //checking if the board is empty. if the board is empty and there isn't a winner it's still on going.
    if (!gameCells.includes("")) {
        //tie message appears
        gameStateDisplay.textContent = tieMessage();
        isGameActive = false;
        return true;
    }

    return false;
};


const handleCellClick = (e) => {
    const cell = e.target;
    const index = parseInt(cell.dataset.cellIndex);

    if (!isGameActive || gameCells[index] !== "") return;

    updateCell(cell, index);

    if (!checkWinner()) {
        switchPlayer();
    }
};

const restartGame = () => {
    isGameActive = true;
    currentPlayer = "X";
    gameCells = Array(9).fill("");
    gameStateDisplay.textContent = playerTurnMessage();
    cells.forEach(cell => cell.textContent = "");
};


cells.forEach(cell => cell.addEventListener("click", handleCellClick));
restartBtn.addEventListener("click", restartGame);