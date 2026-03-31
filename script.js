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

// Wait for button click to start the game
document.getElementById("start-btn").addEventListener("click", startGame);

function startGame() {
  // Prevent multiple games from running at once
  if (gameRunning) return;

  gameRunning = true;
  score = 0;
  timeLeft = 30;

  // Reset display
  document.getElementById("score").textContent = score;
  document.getElementById("time").textContent = timeLeft;

  // Remove any previous end message
  const existing = document.getElementById("end-message");
  if (existing) existing.remove();

  // Clear leftover drops from a previous game
  document.getElementById("game-container").innerHTML = "";

  document.getElementById("start-btn").disabled = true;

  // Create new drops every second (1000 milliseconds)
  dropMaker = setInterval(createDrop, 1000);

  // 30-second countdown timer
  timerInterval = setInterval(() => {
    timeLeft--;
    document.getElementById("time").textContent = timeLeft;
    if (timeLeft <= 0) {
      endGame();
    }
  }, 1000);
}

function createDrop() {
  // Decide if this drop is good or bad (30% chance of bad)
  const isBad = Math.random() < 0.3;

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

  // Make drops fall for 4 seconds
  drop.style.animationDuration = "4s";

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
    drop.remove();
  });

  // Remove drops that reach the bottom (weren't clicked)
  drop.addEventListener("animationend", () => {
    drop.remove();
  });
}

function endGame() {
  gameRunning = false;
  clearInterval(dropMaker);
  clearInterval(timerInterval);

  // Clear remaining drops
  document.getElementById("game-container").innerHTML = "";

  // Re-enable start button
  document.getElementById("start-btn").disabled = false;
  document.getElementById("start-btn").textContent = "Play Again";

  // Pick a random message based on win/lose condition
  const won = score >= 20;
  const messages = won ? winMessages : loseMessages;
  const message = messages[Math.floor(Math.random() * messages.length)];

  // Display the end game message inside the game container
  const msgDiv = document.createElement("div");
  msgDiv.id = "end-message";
  msgDiv.className = won ? "end-message win" : "end-message lose";
  msgDiv.innerHTML = `<p class="end-text">${message}</p><p class="end-score">Your score: ${score}</p>`;
  document.getElementById("game-container").appendChild(msgDiv);
}
