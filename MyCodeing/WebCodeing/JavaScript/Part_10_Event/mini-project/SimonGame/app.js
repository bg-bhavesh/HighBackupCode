let gameseq = [];
let userseq = [];

let Btns = ["yellow", "red", "purple", "green"];

let start = false;
let level = 0;

let h2 = document.querySelector("h2");
let startBtn = document.querySelector("#start-btn");

startBtn.addEventListener("click", function () {
  if (!start) {
    start = true;
    levelUp();
  }
});

function gameFlash(btn) {
  btn.classList.add("flash");
  setTimeout(() => btn.classList.remove("flash"), 250);
}

function userFlash(btn) {
  btn.classList.add("userflash");
  setTimeout(() => btn.classList.remove("userflash"), 250);
}

function levelUp() {
  userseq = [];
  level++;
  h2.innerText = `Level ${level}`;

  let randIdx = Math.floor(Math.random() * Btns.length);
  let randColor = Btns[randIdx];
  let randBtn = document.querySelector(`.${randColor}`);

  gameseq.push(randColor);
  gameFlash(randBtn);
}

function checkAns(idx) {
  if (userseq[idx] === gameseq[idx]) {
    if (userseq.length === gameseq.length) {
      setTimeout(levelUp, 1000);
    }
  } else {
    h2.innerHTML = `Game Over ! You score : <b>${level}</b><br>Click Start to play again`;
    document.body.style.backgroundColor = "red";

    setTimeout(() => {
      document.body.style.backgroundColor = "white";
    }, 200);

    reset();
  }
}

function btnPress(event) {
  if (!start) return;
  event.stopPropagation();

  let btn = this;
  userFlash(btn);

  let userColor = btn.getAttribute("id");
  userseq.push(userColor);

  checkAns(userseq.length - 1);
}

let allbtn = document.querySelectorAll(".btn");
for (let btnP of allbtn) {
  btnP.addEventListener("click", btnPress);
}

function reset() {
  gameseq = [];
  userseq = [];
  level = 0;
  start = false;
}
