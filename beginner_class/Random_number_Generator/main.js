// Get DOM elements
const rollBtn = document.getElementById('rollBtn');
const diceElement = document.getElementById('dice');
const numberDisplay = document.getElementById('number');
const lastNumberDisplay = document.getElementById('lastNumber');
const rollCountDisplay = document.getElementById('rollCount');

// State
let rollCount = 0;
let lastNumber = 0;

// Event listeners
rollBtn.addEventListener('click', rollDice);

// Roll dice function
function rollDice() {
    // Disable button during roll
    rollBtn.disabled = true;

    // Add rolling animation
    diceElement.classList.add('rolling');

    // Generate random number between 1 and 6
    const random = Math.floor(Math.random() * 6) + 1;

    // Simulate roll duration (0.6s to match animation)
    setTimeout(() => {
        // Update display
        numberDisplay.textContent = random;
        lastNumber = random;
        rollCount++;

        // Update info
        lastNumberDisplay.textContent = lastNumber;
        rollCountDisplay.textContent = rollCount;

        // Remove rolling animation
        diceElement.classList.remove('rolling');

        // Re-enable button
        rollBtn.disabled = false;
    }, 600);
}