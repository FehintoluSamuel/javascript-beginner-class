let rollDiceBtn= document.getElementById('rollBtn');
let diceDisplay= document.getElementById('number');
let lastNumberDisplay= document.getElementById('lastNumber');
let rollCountDisplay=0;
let rollCount= document.getElementById('rollCount'); 

const min= 1;
const max= 6;

rollDiceBtn.addEventListener('click', function(){


    console.log(rollCountDisplay); 
    diceDisplay.textContent = Math.floor(Math.random() * (max - min) + min);
    lastNumberDisplay.textContent = diceDisplay.textContent;
    rollCount.textContent= rollCountDisplay+=1;


})



