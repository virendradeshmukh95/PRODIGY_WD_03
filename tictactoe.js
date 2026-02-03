document.addEventListener("DOMContentLoaded", () => {

  const cells = document.querySelectorAll(".cell");
  const statusText = document.getElementById("status");
  const playerXInput = document.getElementById("playerX");
  const playerOInput = document.getElementById("playerO");

  let board, currentPlayer, gameActive, mode;

  const winPatterns = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
  ];

  window.selectMode = function(selectedMode) {
    mode = selectedMode;
    resetGame();

    if (mode === "ai") {
      playerOInput.value = "Computer";
      playerOInput.disabled = true;
    } else {
      playerOInput.disabled = false;
      playerOInput.value = "";
    }
  };

  cells.forEach(cell => {
    cell.addEventListener("click", () => handleClick(cell));
  });

  function getPlayerName(symbol) {
    return symbol === "X"
      ? playerXInput.value || "Player 1"
      : mode === "ai" ? "Computer" : playerOInput.value || "Player 2";
  }

  function handleClick(cell) {
    const index = cell.dataset.index;

    if (!gameActive || board[index]) return;

    board[index] = currentPlayer;
    cell.textContent = currentPlayer;

    if (checkWin()) {
      statusText.textContent = `${getPlayerName(currentPlayer)} Wins! 🎉`;
      gameActive = false;
      return;
    }

    if (!board.includes("")) {
      statusText.textContent = "It's a Draw!";
      gameActive = false;
      return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusText.textContent = `${getPlayerName(currentPlayer)}'s Turn`;

    if (mode === "ai" && currentPlayer === "O") {
      setTimeout(aiMove, 500);
    }
  }

  function aiMove() {
    const emptyCells = board
      .map((v, i) => v === "" ? i : null)
      .filter(v => v !== null);

    const move = emptyCells[Math.floor(Math.random() * emptyCells.length)];
    cells[move].click();
  }

  function checkWin() {
    return winPatterns.some(pattern =>
      pattern.every(i => board[i] === currentPlayer)
    );
  }

  window.resetGame = function() {
    board = ["","","","","","","","",""];
    currentPlayer = "X";
    gameActive = true;

    cells.forEach(cell => cell.textContent = "");

    if (mode) {
      statusText.textContent = `${getPlayerName(currentPlayer)}'s Turn`;
    } else {
      statusText.textContent = "Select Mode to Start";
    }
  };

});
