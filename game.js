
const screens = [
  "main-menu",
  "settings",
  "credits",
  "game-screen",
  "pause-menu",
  "game-over"
];

let gameStarted = false;
let gamePaused = false;

function showScreen(screenName) {
  screens.forEach(name => {
    document.getElementById(name)
      .classList.remove("active");
  });

  document.getElementById(screenName)
    .classList.add("active");
}

function startGame() {
  gameStarted = true;
  gamePaused = false;

  showScreen("game-screen");

  document.getElementById("level").textContent = "1";
  document.getElementById("gold").textContent = "100";
  document.getElementById("hp").textContent = "20";

  document.getElementById("battle-message").textContent =
    "The darkness approaches...";

  document.getElementById("cards").innerHTML = "";

  drawBattlefield();
}

function pauseGame() {
  if (!gameStarted || gamePaused) return;

  gamePaused = true;
  showScreen("pause-menu");
}

function resumeGame() {
  gamePaused = false;
  showScreen("game-screen");
}

function startWave() {
  if (!gameStarted || gamePaused) return;

  document.getElementById("battle-message").textContent =
    "Your first wave is being prepared...";
}

function drawBattlefield() {
  const canvas = document.getElementById("game");
  const ctx = canvas.getContext("2d");

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Dark battlefield
  ctx.fillStyle = "#18241f";
  ctx.fillRect(0, 0, 900, 520);

  // Ground details
  for (let i = 0; i < 90; i++) {
    const x = (i * 137) % 900;
    const y = (i * 83) % 520;

    ctx.fillStyle = "#25332b";
    ctx.fillRect(x, y, 3, 3);
  }

  // Enemy path
  const path = [
    [0, 250],
    [300, 250],
    [300, 100],
    [650, 100],
    [650, 400],
    [900, 400]
  ];

  ctx.strokeStyle = "#62513f";
  ctx.lineWidth = 55;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  ctx.beginPath();
  ctx.moveTo(path[0][0], path[0][1]);

  for (let i = 1; i < path.length; i++) {
    ctx.lineTo(path[i][0], path[i][1]);
  }

  ctx.stroke();

  // Path markings
  ctx.strokeStyle = "#927b5b";
  ctx.lineWidth = 2;
  ctx.setLineDash([10, 15]);

  ctx.beginPath();
  ctx.moveTo(path[0][0], path[0][1]);

  for (let i = 1; i < path.length; i++) {
    ctx.lineTo(path[i][0], path[i][1]);
  }

  ctx.stroke();
  ctx.setLineDash([]);

  // Base
  ctx.fillStyle = "#9f3535";
  ctx.fillRect(825, 365, 55, 70);

  ctx.fillStyle = "#e5bb75";
  ctx.font = "18px Georgia";
  ctx.fillText("BASE", 830, 455);

  // Instructions
  ctx.fillStyle = "#d5b777";
  ctx.font = "18px Georgia";
  ctx.fillText("THE CORRUPTED PATH", 25, 40);
}

document.getElementById("sound-toggle")
  .addEventListener("change", event => {
    console.log("Sound enabled:", event.target.checked);
  });

document.getElementById("damage-toggle")
  .addEventListener("change", event => {
    console.log("Damage numbers:", event.target.checked);
  });
