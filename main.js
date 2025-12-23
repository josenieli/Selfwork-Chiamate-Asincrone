let startBtn = document.querySelector('#startBtn');
let pauseBtn = document.querySelector('#pauseBtn');
let resetBtn = document.querySelector('#resetBtn');
let secondsInput = document.querySelector('#secondsInput');
let countdownDisplay = document.querySelector('#countdown');

let timer;

let counter = 0;

startBtn.addEventListener('click', ()=>{
    if(!timer){
        if(counter === 0) {
        counter = parseInt(secondsInput.value) || 0;
        secondsInput.value = '';
        }
        countdownDisplay.innerHTML = counter;
    
        timer = setInterval(()=>{
            if(counter > 0){
                counter--;
                countdownDisplay.innerHTML = counter;
            }else{
                clearInterval(timer);
                timer = null;
            }
        },1000);
    }
});

pauseBtn.addEventListener('click', ()=>{
    clearInterval(timer);
    timer = null;
})

resetBtn.addEventListener('click',()=>{
    clearInterval(timer);
    timer = null;
    counter = 0;
    countdownDisplay.innerHTML = counter;
    secondsInput.value = '';
})