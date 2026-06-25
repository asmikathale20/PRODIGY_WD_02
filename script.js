let startTime;
let elapsedTime = 0;
let timerInterval;

const display = document.getElementById("display");
const lapList = document.getElementById("lapList");

function updateTime(){

    const currentTime = Date.now() - startTime + elapsedTime;

    let milliseconds = currentTime % 1000;
    let seconds = Math.floor(currentTime / 1000) % 60;
    let minutes = Math.floor(currentTime / 60000) % 60;
    let hours = Math.floor(currentTime / 3600000);

    display.textContent =
        `${String(hours).padStart(2,'0')}:` +
        `${String(minutes).padStart(2,'0')}:` +
        `${String(seconds).padStart(2,'0')}:` +
        `${String(milliseconds).padStart(3,'0')}`;
}

document.getElementById("start").addEventListener("click",()=>{

    if(!timerInterval){
        startTime = Date.now();

        timerInterval = setInterval(updateTime,10);
    }

});

document.getElementById("pause").addEventListener("click",()=>{

    if(timerInterval){

        clearInterval(timerInterval);

        elapsedTime += Date.now() - startTime;

        timerInterval = null;
    }

});

document.getElementById("reset").addEventListener("click",()=>{

    clearInterval(timerInterval);

    timerInterval = null;

    elapsedTime = 0;

    display.textContent = "00:00:00:000";

    lapList.innerHTML = "";

});

document.getElementById("lap").addEventListener("click",()=>{

    if(display.textContent !== "00:00:00:000"){

        const li = document.createElement("li");

        li.textContent = display.textContent;

        lapList.prepend(li);

    }

});