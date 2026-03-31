// Difficulty settings
const difficultySettings = {
  easy:   { timeLimit: 45, winScore: 10,  spawnInterval: 1500, fallDuration: 5,   badChance: 0.15 },
  normal: { timeLimit: 30, winScore: 20,  spawnInterval: 1000, fallDuration: 4,   badChance: 0.30 },
  hard:   { timeLimit: 20, winScore: 35,  spawnInterval: 600,  fallDuration: 2.5, badChance: 0.45 },
};

let selectedDifficulty = "normal";

// Variables to control game state
let gameRunning = false;
let dropMaker;
let score = 0;
let timeLeft = 30;
let timerInterval;

// Message arrays for end game
const winMessages = [
  "Amazing! You're a water hero!",
  "Fantastic! You helped bring clean water to the world!",
  "Outstanding! charity: water would be proud of you!",
  "Incredible! You caught so many clean drops!"
];

const loseMessages = [
  "So close! Try again to help more people!",
  "Keep practicing — clean water needs you!",
  "Don't give up! Every drop counts!",
  "Almost there! Give it another shot!"
];

// Difficulty button selection
document.querySelectorAll(".diff-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    if (gameRunning) return;
    selectedDifficulty = btn.dataset.difficulty;
    document.querySelectorAll(".diff-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
  });
});

// Wait for button click to start the game
document.getElementById("start-btn").addEventListener("click", startGame);

function startGame() {
  // Prevent multiple games from running at once
  if (gameRunning) return;

  const settings = difficultySettings[selectedDifficulty];

  gameRunning = true;
  score = 0;
  timeLeft = settings.timeLimit;

  // Reset display
  document.getElementById("score").textContent = score;
  document.getElementById("time").textContent = timeLeft;

  // Remove any previous end message
  const existing = document.getElementById("end-message");
  if (existing) existing.remove();

  // Clear leftover drops from a previous game
  document.getElementById("game-container").innerHTML = "";

  document.getElementById("start-btn").disabled = true;
  document.querySelectorAll(".diff-btn").forEach(b => b.disabled = true);

  // Create new drops based on difficulty spawn interval
  dropMaker = setInterval(() => createDrop(settings), settings.spawnInterval);

  // Countdown timer
  timerInterval = setInterval(() => {
    timeLeft--;
    document.getElementById("time").textContent = timeLeft;
    if (timeLeft <= 0) {
      endGame(settings.winScore);
    }
  }, 1000);
}

function createDrop(settings) {
  // Decide if this drop is good or bad based on difficulty
  const isBad = Math.random() < settings.badChance;

  // Create a new div element that will be our water drop
  const drop = document.createElement("div");
  drop.className = isBad ? "water-drop bad-drop" : "water-drop";

  // Make drops different sizes for visual variety
  const initialSize = 60;
  const sizeMultiplier = Math.random() * 0.8 + 0.5;
  const size = initialSize * sizeMultiplier;
  drop.style.width = drop.style.height = `${size}px`;

  // Position the drop randomly across the game width
  const gameWidth = document.getElementById("game-container").offsetWidth;
  const xPosition = Math.random() * (gameWidth - 60);
  drop.style.left = xPosition + "px";

  // Fall duration based on difficulty
  drop.style.animationDuration = `${settings.fallDuration}s`;

  // Add the new drop to the game screen
  document.getElementById("game-container").appendChild(drop);

  // Handle click: +1 for good drops, -1 penalty for bad drops
  drop.addEventListener("click", () => {
    if (!gameRunning) return;
    if (isBad) {
      score = Math.max(0, score - 1);
    } else {
      score++;
    }
    document.getElementById("score").textContent = score;

    // Pop animation before removal
    drop.classList.add("clicked");
    drop.addEventListener("animationend", () => drop.remove(), { once: true });
  });

  // Remove drops that reach the bottom (weren't clicked)
  drop.addEventListener("animationend", () => {
    if (!drop.classList.contains("clicked")) {
      drop.remove();
    }
  });
}

function endGame(winScore) {
  gameRunning = false;
  clearInterval(dropMaker);
  clearInterval(timerInterval);

  // Clear remaining drops
  document.getElementById("game-container").innerHTML = "";

  // Re-enable start button and difficulty buttons
  document.getElementById("start-btn").disabled = false;
  document.getElementById("start-btn").textContent = "Play Again";
  document.querySelectorAll(".diff-btn").forEach(b => b.disabled = false);

  // Pick a random message based on win/lose condition
  const won = score >= winScore;
  const messages = won ? winMessages : loseMessages;
  const message = messages[Math.floor(Math.random() * messages.length)];

  // Display the end game message inside the game container
  const msgDiv = document.createElement("div");
  msgDiv.id = "end-message";
  msgDiv.className = won ? "end-message win" : "end-message lose";
  msgDiv.innerHTML = `<p class="end-text">${message}</p><p class="end-score">Your score: ${score}</p>`;
  document.getElementById("game-container").appendChild(msgDiv);
}
