// Get the buttons and displays
const startBtn = document.getElementById('startBtn');
const stopBtn = document.getElementById('stopBtn');

const systolicDisplay = document.getElementById('systolicDisplay');
const diastolicDisplay = document.getElementById('diastolicDisplay');
const pulseDisplay = document.getElementById('pulseDisplay');

const statusText = document.getElementById('statusText');

const memSys = document.getElementById('mem-sys');
const memDia =  document.getElementById('mem-dia');
const memPul =  document.getElementById('mem-pul')
const memTime = document.querySelectorAll('.mem-time');


// STEP 1: Create random numbers for BP
 
startBtn.addEventListener('click', function() {

    let randSystolic    =   (Math.floor(Math.random()*(200-30+1))+30);
    let randDiastolic   =   (Math.floor(Math.random()*(200-30+1))+30);
    let randPulse       =   (Math.floor(Math.random()*(200-30+1))+30);
    let time            =   new Date();


    // Change status to MEASURING
    statusText.textContent = 'MEASURING...';

    // Change the display
    systolicDisplay.textContent = randSystolic;
    diastolicDisplay.textContent = randDiastolic;
    pulseDisplay.textContent = randPulse;
    console.log(time.toLocaleTimeString());



    // Disable START button (user can't click it again)
    startBtn.disabled = true;

    // Enable STOP button (user can now click STOP)
    stopBtn.disabled = false;

    // Change Memory
    memSys.textContent  =   randSystolic;
    memPul.textContent  =   randPulse;
    memDia.textContent  =   randDiastolic;
    memTime.forEach(function(item){
        item.textContent = time.toLocaleTimeString();
    });

    // Classification Logic
    if (randSystolic < 90 && randDiastolic < 60 ){
        statusText.textContent =    'Low Blood Pressure'
    }
    else if (randSystolic   > 120 && randDiastolic > 80 ){
        statusText.textContent =    'High Blood Pressure'
    }
    else    {
        statusText.textContent = 'Normal Blood Pressure'
    }

});

stopBtn.addEventListener('click', function(){
    // Clear all displays
    systolicDisplay.textContent = '---';
    diastolicDisplay.textContent = '---';
    pulseDisplay.textContent = '--';

    // Change status back to IDLE
    statusText.textContent = 'IDLE';

    // Enable START button again
    startBtn.disabled = false;

    // Disable STOP button
    stopBtn.disabled = true;

});