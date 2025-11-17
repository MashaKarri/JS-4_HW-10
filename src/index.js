// Task №1
const messageBlock = document.querySelector(".message-block");
let count = 0;

const id = setInterval(() => {
  count += 1;
  messageBlock.innerHTML += `${count} повідомлення <br>`;

  if (count === 5) {
    clearInterval(id);
  }
}, 1000);


// Task №2
const shapes = document.querySelectorAll(".square, .circle, .diamond");

setInterval(() => {
  shapes.forEach((shape) => {
    const color = `rgb(${Math.floor(Math.random() * 256)}, ${Math.floor(
      Math.random() * 256
    )}, ${Math.floor(Math.random() * 256)})`;
    shape.style.backgroundColor = color;

    const size = Math.floor(Math.random() * (150 - 50 + 1)) + 50;
    shape.style.width = size + "px";
    shape.style.height = size + "px";

    const offsetX = Math.floor(Math.random() * 100) - 50;
    const offsetY = Math.floor(Math.random() * 100) - 50;

    let transformValue = `translate(${offsetX}px, ${offsetY}px)`;
    if (shape.classList.contains("diamond")) {
      transformValue = transformValue + "rotate(45deg)";
    }
    shape.style.transform = transformValue;
  });
}, 2000);


// Task №3
const startBtn = document.querySelector(".startBtn");
const star = document.querySelector(".star");
const hexagon = document.querySelector(".hexagon");
const triangle = document.querySelector(".triangle");
const time = document.querySelector("#time");
const starCount = document.querySelector("#starCount");
const hexagonCount = document.querySelector("#hexagonCount");
const triangleCount = document.querySelector("#triangleCount");
const endGame = document.querySelector(".game-end");

let starClicks = 0;
let hexagonClicks = 0;
let triangleClicks = 0;
let timer = null;
let timeLeft = 10;
let gameActive = false;

startBtn.addEventListener("click", () => {
  if (gameActive) return;

  starClicks = 0;
  hexagonClicks = 0;
  triangleClicks = 0;
  timeLeft = 10;

  starCount.textContent = 0;
  hexagonCount.textContent = 0;
  triangleCount.textContent = 0;
  time.textContent = 10;
  endGame.textContent = "";

  gameActive = true;

  timer = setInterval(() => {
    timeLeft -= 1;
    time.textContent = timeLeft;

    if (timeLeft === 0) {
      clearInterval(timer);
      gameActive = false;

      endGame.textContent = "Гру завершено!";
    }
  }, 1000);
});

star.addEventListener("click", () => {
  if (!gameActive) return;
  starClicks += 1;
  starCount.textContent = starClicks;
});

hexagon.addEventListener("click", () => {
  if (!gameActive) return;
  hexagonClicks += 1;
  hexagonCount.textContent = hexagonClicks;
});

triangle.addEventListener("click", () => {
  if (!gameActive) return;
  triangleClicks += 1;
  triangleCount.textContent = triangleClicks;
});


// Task №4
const inputSeconds = document.querySelector(".seconds-input");
const beginBtn = document.querySelector(".startTimerBtn");
const messageBox = document.querySelector(".message");

beginBtn.addEventListener("click", () => {
  const seconds = Number(inputSeconds.value);

  if (seconds <= 0) {
    messageBox.textContent = "Введіть правильне число";
    return;
  }

  setTimeout(() => {
    messageBox.textContent = "Hello Everyone! My name is Mariya)";
  }, seconds * 1000);

  inputSeconds.value = "";
});
