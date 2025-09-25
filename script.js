(() => {
  const boardSize = 5;
  const totalShips = 3;
  const maxShots = 10;

  let playerShips = [];
  let computerShips = [];
  let playerHits = 0;
  let computerHits = 0;
  let shotsLeft = maxShots;
  let gameOver = false;

  const playerBoard = document.getElementById("player-board");
  const computerBoard = document.getElementById("computer-board");
  const status = document.getElementById("status");
  const newGameBtn = document.getElementById("new-game");
  const giveUpBtn = document.getElementById("give-up");

  
  function createBoard(boardElement, clickable) {
    boardElement.innerHTML = "";
    for(let i = 0; i < boardSize * boardSize; i++) {
      const cell = document.createElement("div");
      cell.classList.add("cell");
      cell.dataset.index = i;
      if(clickable) {
        cell.addEventListener("click", handlePlayerShot);
      }
      boardElement.appendChild(cell);
    }
  }

 
  function placeShipsRandomly() {
    let ships = [];
    while(ships.length < totalShips) {
      const pos = Math.floor(Math.random() * boardSize * boardSize);
      if(!ships.includes(pos)) ships.push(pos);
    }
    return ships;
  }

  
  function markPlayerShips() {
    const cells = playerBoard.querySelectorAll(".cell");
    playerShips.forEach(pos => {
      cells[pos].classList.add("ship");
      cells[pos].textContent = "🚢";
    });
  }

  
  function handlePlayerShot(e) {
    if(gameOver) return;

    const index = Number(e.target.dataset.index);
    if(e.target.classList.contains("hit-computer") || e.target.classList.contains("miss")) return;

    shotsLeft--;

    if(computerShips.includes(index)) {
      e.target.classList.add("hit-computer");
      e.target.textContent = "💥";
      playerHits++;
      status.textContent = `💥 Acertou! Tiros restantes: ${shotsLeft}`;
      if(playerHits === totalShips) {
        status.textContent = "🎉 Parabéns! Você afundou todos os navios da máquina! Você venceu!";
        gameOver = true;
        return;
      }
    } else {
      e.target.classList.add("miss");
      e.target.textContent = "❌";
      status.textContent = `💦 Errou! Tiros restantes: ${shotsLeft}`;
    }

    if(shotsLeft <= 0 && playerHits < totalShips) {
      status.textContent = "⏰ Acabaram os tiros! A máquina venceu!";
      gameOver = true;
      return;
    }

    if(!gameOver) {
      setTimeout(computerShot, 700); 
    }
  }

  
  function computerShot() {
    if(gameOver) return;

    const cells = playerBoard.querySelectorAll(".cell");
    let index;

    do {
      index = Math.floor(Math.random() * boardSize * boardSize);
    } while(cells[index].classList.contains("hit-player") || cells[index].classList.contains("miss"));

    if(playerShips.includes(index)) {
      cells[index].classList.add("hit-player");
      cells[index].textContent = "💥";
      computerHits++;
      status.textContent += " | Máquina acertou um navio seu!";

      if(computerHits === totalShips) {
        status.textContent = "😢 A máquina afundou todos os seus navios! Você perdeu!";
        gameOver = true;
        return;
      }
    } else {
      cells[index].classList.add("miss");
      cells[index].textContent = "❌";
      status.textContent += " | Máquina errou!";
    }
  }

  
  function resetGame() {
    gameOver = false;
    playerHits = 0;
    computerHits = 0;
    shotsLeft = maxShots;
    status.textContent = "Clique nas células do tabuleiro do computador para atirar!";
    playerShips = placeShipsRandomly();
    computerShips = placeShipsRandomly();

    createBoard(playerBoard, false);
    createBoard(computerBoard, true);
    markPlayerShips();
  }

  
  function giveUp() {
    if(gameOver) return;
    gameOver = true;
    status.textContent = "Você desistiu! 😢";

    const cells = computerBoard.querySelectorAll(".cell");
    computerShips.forEach(pos => {
      const cell = cells[pos];
      if(!cell.classList.contains("hit-computer")) {
        cell.classList.add("hit-computer");
        cell.textContent = "🚢";
      }
    });
  }

  newGameBtn.addEventListener("click", resetGame);
  giveUpBtn.addEventListener("click", giveUp);

  resetGame();

})();
