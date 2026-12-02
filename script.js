// Digital Clock

function updateClock() {

    let now = new Date();

    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    hours = String(hours).padStart(2, "0");
    minutes = String(minutes).padStart(2, "0");
    seconds = String(seconds).padStart(2, "0");

    document.getElementById("clock").innerText =
        hours + ":" + minutes + ":" + seconds;
}

// Clock runs every 1 second
setInterval(updateClock, 1000);

updateClock();


// Stopwatch

let seconds = 0;
let stopwatchInterval = null;

function updateStopwatch() {

    seconds++;

    let hrs = Math.floor(seconds / 3600);
    let mins = Math.floor((seconds % 3600) / 60);
    let secs = seconds % 60;

    hrs = String(hrs).padStart(2, "0");
    mins = String(mins).padStart(2, "0");
    secs = String(secs).padStart(2, "0");

    document.getElementById("stopwatch").innerText =
        hrs + ":" + mins + ":" + secs;
}


// Start
function startStopwatch() {

    if (stopwatchInterval === null) {

        stopwatchInterval = setInterval(updateStopwatch, 1000);

    }
}


// Stop
function stopStopwatch() {

    clearInterval(stopwatchInterval);

    stopwatchInterval = null;
}


// Reset
function resetStopwatch() {

    clearInterval(stopwatchInterval);

    stopwatchInterval = null;

    seconds = 0;

    document.getElementById("stopwatch").innerText = "00:00:00";
}