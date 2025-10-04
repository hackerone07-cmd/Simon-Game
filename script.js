let h3 = document.querySelector("h3");

let btns = ["red", "green", "yellow", "purple"];

let gameSeq = [];
let userSeq = [];

let started = false;
let level = 0;

document.addEventListener("keydown", function () {
  if (started === false) {
    started = true; // ✅ Fixed assignment
    levelUp();
  }
});

function gameFlash(btn) {
  btn.style.backgroundColor = "white";
  setTimeout(function () {
    btn.style.backgroundColor = "";
  }, 350);
}

function userFlash(btn) {
  btn.style.backgroundColor = "gray";
  setTimeout(function () {
    btn.style.backgroundColor = "";
  }, 350);
}

function levelUp() {
  userSeq = []; // ✅ Reset user sequence for new level
  level++;

  h3.innerText = `level ${level}`;

  let randomIdx = Math.floor(Math.random() * btns.length); // ✅ Use full length
  let randomColor = btns[randomIdx];
  let randBtn = document.querySelector(`.${randomColor}`);

  gameSeq.push(randomColor);
  console.log(gameSeq);
  gameFlash(randBtn);
}

function checkCurrent() {
  let idx = userSeq.length - 1;
  if (userSeq[idx] === gameSeq[idx]) {
    console.log("same value");
    if (userSeq.length === gameSeq.length) {
      setTimeout(levelUp, 1000); // ✅ Move to next level
    }
  } else {
    h3.innerText = `game over`;
    started = false;
    gameSeq = [];
    userSeq = [];
    level = 0;
  }
}

function btnPress() {
  if (!started) return; // ✅ Prevent button press before game starts

  console.log(this);
  let btn = this;
  userFlash(btn);

  let userColor = btn.getAttribute("id");
  userSeq.push(userColor);
  console.log(userSeq);
  checkCurrent();
}

let allBtns = document.querySelectorAll(".btn");
for (let btn of allBtns) {
  btn.addEventListener("click", btnPress);
}