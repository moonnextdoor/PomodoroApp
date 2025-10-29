
const pomodoro = document.getElementById("pomodoro-btn");
const shortBreak = document.getElementById("short-break-btn");
const longBreak = document.getElementById("long-break-btn");
const minutes = document.getElementById("minutes");
const seconds = document.getElementById("seconds");

const startBtn = document.getElementById("start-btn");
const pauseBtn = document.getElementById("pause-btn");
const resetBtn = document.getElementById("reset-btn");

let timer = null;
let remainingSeconds = 0;
let isRunning = false;
let currentMode = "pomodoro"; //default

pomodoro.addEventListener("click", () => setMode("pomodoro", 25, "red"));
shortBreak.addEventListener("click", () => setMode("short", 5, "blue"));
longBreak.addEventListener("click", () => setMode("long", 15, "purple"));

startBtn.addEventListener("click", startTimer);
pauseBtn.addEventListener("click", pauseTimer);
resetBtn.addEventListener("click", resetTimer);

function setMode(mode, mins, color) {

    clearInterval(timer);
    isRunning = false;
    currentMode = mode

    document.body.style.background = color;
    minutes.textContent = mins.toString().padStart(2, "0");
    seconds.textContent = "00";

    //reset mode, reset colors 
    [pomodoro, shortBreak, longBreak].forEach(btn => {
        btn.classList.remove("active");
        btn.style.backgroundColor = "white";
        btn.style.color = "black";
    });

    [pomodoro, shortBreak, longBreak].forEach(btn => btn.classList.remove("active"));
    if (mode === "pomodoro") {
        pomodoro.classList.add("active");
        pomodoro.style.backgroundColor = "red";
        pomodoro.style.color = "white";
        resetBtn.style.backgroundColor = "white";
        resetBtn.style.color = "black";
    }
    if (mode === "short") {
        shortBreak.classList.add("active");
        shortBreak.style.backgroundColor = "blue";
        shortBreak.style.color = "white";
        resetBtn.style.backgroundColor = "red";
        resetBtn.style.color = "white";
    }
    if (mode === "long") {
        longBreak.classList.add("active");
        longBreak.style.backgroundColor = "purple";
        longBreak.style.color = "white";
        resetBtn.style.backgroundColor = "red";
        resetBtn.style.color = "white";
    }
}

function startTimer() {
    if (isRunning) return;
    isRunning = true;

    let mins = parseInt(minutes.textContent);
    let secs = parseInt(seconds.textContent);
    remainingSeconds = mins * 60 + secs;

    timer = setInterval(() => {
        if (remainingSeconds <= 0) {
            clearInterval(timer);
            isRunning = false;
            return;
        }

        remainingSeconds--;
        const m = Math.floor(remainingSeconds / 60);
        const s = remainingSeconds % 60;
        minutes.textContent = m.toString().padStart(2, "0");
        seconds.textContent = s.toString().padStart(2, "0");
    }, 1000);
}

function pauseTimer() {
    if (!isRunning) return;
    clearInterval(timer);
    isRunning = false;
}

function resetTimer() {
    clearInterval(timer);
    isRunning = false;

    if (currentMode === "pomodoro") setMode("pomodoro", 25, "red");
    if (currentMode === "short") setMode("short", 5, "blue");
    if (currentMode === "long") setMode("long", 15, "purple");

    seconds.textContent = "00";
}
