// Get the buttons and displays
const startBtn = document.getElementById('startBtn');
const stopBtn = document.getElementById('stopBtn');

const systolicDisplay = document.getElementById('systolicDisplay');
const diastolicDisplay = document.getElementById('diastolicDisplay');
const pulseDisplay = document.getElementById('pulseDisplay');

const statusText = document.getElementById('statusText');


// STEP 1: Create random numbers for BP
function generateRandomBP() {
    // Random Systolic (90 to 140)
    const systolic = Math.floor(Math.random() * 51) + 90;
    
    // Random Diastolic (60 to 90)
    const diastolic = Math.floor(Math.random() * 31) + 60;
    
    // Random Pulse (60 to 100)
    const pulse = Math.floor(Math.random() * 41) + 60;
    
    return { systolic, diastolic, pulse };
}


// STEP 2: Show numbers on screen
function showReadings(sys, dia, pul) {
    systolicDisplay.textContent = sys;
    diastolicDisplay.textContent = dia;
    pulseDisplay.textContent = pul;
}


// STEP 3: START button - when clicked, generate and show BP
startBtn.addEventListener('click', function() {
    // Generate random BP numbers
    const bp = generateRandomBP();
    
    // Show the numbers on screen
    showReadings(bp.systolic, bp.diastolic, bp.pulse);
    
    // Change status to MEASURING
    statusText.textContent = 'MEASURING...';
    
    // Disable START button (user can't click it again)
    startBtn.disabled = true;
    
    // Enable STOP button (user can now click STOP)
    stopBtn.disabled = false;
});


// STEP 4: STOP button - clear everything
stopBtn.addEventListener('click', function() {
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