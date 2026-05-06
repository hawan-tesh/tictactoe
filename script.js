const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");

const modeSelect = document.getElementById("modeSelect");
const nameBox = document.getElementById("nameBox");

const playerXInput = document.getElementById("playerX");
const playerOInput = document.getElementById("playerO");

const singleBtn = document.getElementById("singleBtn");
const twoBtn = document.getElementById("twoBtn");
const startBtn = document.getElementById("startBtn");

const resetBtn = document.getElementById("resetBtn");

let board = ["","","","","","","","",""];
let currentPlayer = "X";
let gameActive = false;

let mode = "";
let playerX = "Player X";
let playerO = "Computer";

const winPatterns = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6]
];

// 🎮 MODE SELECT
singleBtn.onclick = () => {
  mode = "single";
  showNameBox();
};

twoBtn.onclick = () => {
  mode = "multi";
  showNameBox(true);
};

function showNameBox(twoPlayer = false) {
  nameBox.style.display = "block";
  playerOInput.style.display = twoPlayer ? "inline-block" : "none";
  statusText.textContent = "Enter name(s) and start";
}

// 🚀 START GAME
startBtn.onclick = () => {
  playerX = playerXInput.value || "Player X";

  if (mode === "multi") {
    playerO = playerOInput.value || "Player O";
  } else {
    playerO = "Computer";
  }

  resetGame();
  gameActive = true;

  statusText.textContent = `${playerX}'s turn (X)`;
};

// 🖱️ MOVE
cells.forEach(cell => {
  cell.onclick = () => {
    let i = cell.dataset.i;

    if (!gameActive || board[i] !== "") return;

    playMove(i, currentPlayer);

    if (mode === "single" && currentPlayer === "O") {
      setTimeout(computerMove, 400);
    }
  };
});

// ✏️ PLAY MOVE
function playMove(i, player) {
  board[i] = player;
  render();
  checkWinner();
  switchTurn();
}

// 🔁 SWITCH
function switchTurn() {
  currentPlayer = currentPlayer === "X" ? "O" : "X";

  if (!gameActive) return;

  statusText.textContent =
    currentPlayer === "X"
      ? `${playerX}'s turn (X)`
      : `${playerO}'s turn (O)`;
}

// 🧠 WIN CHECK
function checkWinner() {
  for (let p of winPatterns) {
    let [a,b,c] = p;

    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      gameActive = false;

      let winner = board[a] === "X" ? playerX : playerO;
      statusText.textContent = `${winner} wins 🎉`;
      return;
    }
  }

  if (!board.includes("")) {
    gameActive = false;
    statusText.textContent = "Draw 🤝";
  }
}

// 🤖 SIMPLE AI
function computerMove() {
  let empty = board
    .map((v,i) => v === "" ? i : null)
    .filter(v => v !== null);

  if (empty.length === 0) return;

  let move = empty[Math.floor(Math.random() * empty.length)];
  playMove(move, "O");
}

// 🎨 RENDER
function render() {
  cells.forEach((c,i) => c.textContent = board[i]);
}

// 🔄 RESET
resetBtn.onclick = resetGame;

function resetGame() {
  board = ["","","","","","","","",""];
  currentPlayer = "X";
  gameActive = false;
  render();
  statusText.textContent = "Choose a mode";
}