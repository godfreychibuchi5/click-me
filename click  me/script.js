function sayHello() {
  alert("Hello, welcome to Buchi's World!");
}

let initialTime = 10;   // default reset value
let time = initialTime;
let intervalId;

const timeDisplay = document.getElementById("time");
const startBtn = document.getElementById("start-btn");
const stopBtn = document.getElementById("stop-btn");

// Start countdown with reset
startBtn.addEventListener("click", () => {
  clearInterval(intervalId);     // clear any old countdown
  time = initialTime;            // reset to 10
  timeDisplay.textContent = time;

  intervalId = setInterval(() => {
    if (time > 0) {
      time--;
      timeDisplay.textContent = time;
    } else {
      clearInterval(intervalId);
      intervalId = null;
      alert("Time's up!");
    }
  }, 1000);
});

// Stop countdown
stopBtn.addEventListener("click", () => {
  clearInterval(intervalId);
  intervalId = null;
});