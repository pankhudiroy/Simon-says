let gameSeq = [];
let userSeq = [];
let highScore = 0;
let btns = ["yellow", "red", "blue", "green"];

let gameStarted = false;
let level = 0;
let startTriggered = false;

let h2 = document.querySelector("h2");
let p = document.querySelector("p");
const body = document.querySelector("body");

// Start game on keypress, touch, or click
document.addEventListener("keypress", startGame);
document.addEventListener("touchstart", startGame);
document.addEventListener("click", startGame);

function startGame() {
  if (!gameStarted && !startTriggered) {
    startTriggered = true;
    gameStarted = true;
    levelUp();
  }
}

function restart() {
  gameSeq = [];
  userSeq = [];
  gameStarted = false;
  startTriggered = false;
  level = 0;
}

function btnFlash(btn) {
  btn.classList.add("flash");
  requestAnimationFrame(() => {
    setTimeout(() => {
      btn.classList.remove("flash");
    }, 200);
  });
}

function userBtnFlash(btn) {
  btn.classList.add("shadow");
    setTimeout(() => {
      btn.classList.remove("shadow");
    }, 40);
}

function levelUp() {
  userSeq = [];
  level++;
  h2.innerText = `Level ${level}`;
  highScore = Math.max(highScore, level);

  let randIdx = Math.floor(Math.random() * 4);
  let randColor = btns[randIdx];
  let randbtn = document.querySelector(`.${randColor}`);
  gameSeq.push(randColor);
  btnFlash(randbtn);
}

function checkAns(idx) {
  if (userSeq[idx] === gameSeq[idx]) {
    if (userSeq.length === gameSeq.length) {
      setTimeout(levelUp, 1000);
    }
  } else {
    h2.innerHTML = `Game Over! Your score was <b>${level}</b><br>Press any key or tap to start.`;
    body.classList.add("overRed");
      setTimeout(() => {
        body.classList.remove("overRed");
      }, 90);
      setTimeout(() => {
        restart();
      }, 500);
      p.innerText = `Highest score: ${highScore}`;
  }
}

function btnPress() {
  let btn = this;
  let userColor = btn.getAttribute("id");
  userSeq.push(userColor);
  userBtnFlash(btn);
  checkAns(userSeq.length - 1);
}

let allBtns = document.querySelectorAll(".btn");
for (let btn of allBtns) {
  btn.addEventListener("click", btnPress);
}

 // Modal functionality
    const helpBtn = document.getElementById("helpBtn");
    const rulesModal = document.getElementById("rulesModal");
    const closeBtn = document.getElementById("closeBtn");

    helpBtn.addEventListener("click", () => {
      rulesModal.style.display = "flex";
    });

    closeBtn.addEventListener("click", () => {
      rulesModal.style.display = "none";
    });

    // Close modal if user clicks outside content
    window.addEventListener("click", (e) => {
      if (e.target === rulesModal) {
        rulesModal.style.display = "none";
      }
    });