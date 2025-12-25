// --- Navigation Logic ---
function nextScreen(currentScreenNum) {
    // Hide current screen
    const currentScreen = document.getElementById(`screen${currentScreenNum}`);
    currentScreen.classList.add('hidden');

    // Show next screen
    const nextScreenNum = currentScreenNum + 1;
    const nextScreen = document.getElementById(`screen${nextScreenNum}`);
    if (nextScreen) {
        nextScreen.classList.remove('hidden');
        nextScreen.style.opacity = 0;
        setTimeout(() => {
            nextScreen.style.opacity = 1;
        }, 50); // Small delay for fade-in effect
    }
}

function revealMessage() {
    const msgBox = document.getElementById('final-message');
    msgBox.classList.remove('hidden');
    // Optional: Hide the tap hint
    document.querySelector('.tap-hint').style.display = 'none';
}

// --- Falling Snow Effect ---
function createSnowflake() {
    const snowContainer = document.querySelector('.snow-container');
    const snowflake = document.createElement('div');
    snowflake.classList.add('snowflake');
    snowflake.innerHTML = '❄';
    
    // Randomize position and animation properties
    snowflake.style.left = Math.random() * 100 + 'vw';
    snowflake.style.animationDuration = Math.random() * 3 + 2 + 's'; // between 2-5s
    snowflake.style.opacity = Math.random();
    snowflake.style.fontSize = Math.random() * 10 + 10 + 'px';

    snowContainer.appendChild(snowflake);

    // Remove snowflake after animation ends to keep DOM clean
    setTimeout(() => {
        snowflake.remove();
    }, 5000);
}

// Create snow every 100ms
setInterval(createSnowflake, 100);  