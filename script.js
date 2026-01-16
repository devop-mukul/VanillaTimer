let countdown;

const timerDisplay = document.querySelector('.display_time-left');

const endTime = document.querySelector('.display_end-time');

const buttons = document.querySelectorAll('[data-time]');

function timer(seconds) {

    //clear any existing timers
    clearInterval(countdown);

    // setInterval(function() {
    //     console.log(seconds);
    //     seconds--;
    // }, 1000); NOT really useful, pauses after some time

    const now = Date.now();
    const then = now + seconds * 1000;

    displayTimeLeft(seconds);
    displayEndTime(then);

    countdown = setInterval(() => {
        const secondsLeft = Math.round((then - Date.now()) / 1000);
        console.log(secondsLeft);
        //check if we should stop it

        if(secondsLeft < 0) {
            // return; not helping totally stop nahi krta run krega bus show nahi krega
            clearInterval(countdown);
            return;
        }
        //display it
        displayTimeLeft(secondsLeft);
    }, 1000);
    // console.log(now, then);
}

function displayTimeLeft(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remainderSeconds = seconds % 60;

    const display = `${minutes}:${remainderSeconds < 10 ? '0' : ''}${remainderSeconds}`;
    timerDisplay.textContent = display;
    document.title = display;
    // console.log({minutes}, {remainderSeconds});
}

function displayEndTime(timestamp) {
    const end = new Date(timestamp);
    const hour = end.getHours();
    const minutes = end.getMinutes();

    endTime.textContent = `Be back at ${hour}:${minutes < 10 ? '0' : ''}${minutes < 10 ? '0' : ''}${minutes}`;

    // endTime.textContent = `Be back at ${hour > 12 ? hour - 12 : hour}:${minutes < 10 ? '0' : ''}${minutes}`;
}

function startTimer() {
    const seconds = parseInt(this.dataset.time); 
    // console.log(seconds);
    timer(seconds); 
}

buttons.forEach(button => button.addEventListener('click', startTimer))

document.customForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const mins = this.minutes.value;
    timer(mins * 60);
    this.reset();
})