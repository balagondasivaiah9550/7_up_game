const resultText = document.getElementById('result-text');
const dice1Element = document.getElementById('dice1');
const dice2Element = document.getElementById('dice2');

function drawDots(diceElement, value) {
    diceElement.innerHTML = ''; // Clear previous dots
    diceElement.setAttribute('data-value', value);
    const dotPositions = {
        1: ['center'],
        2: ['top-left', 'bottom-right'],
        3: ['top-left', 'center', 'bottom-right'],
        4: ['top-left', 'top-right', 'bottom-left', 'bottom-right'],
        5: ['top-left', 'top-right', 'center', 'bottom-left', 'bottom-right'],
        6: ['top-left', 'top-right', 'middle-left', 'middle-right', 'bottom-left', 'bottom-right']
    };
    dotPositions[value].forEach(pos => {
        const dot = document.createElement('div');
        dot.className = `dot dot-${pos}`;
        diceElement.appendChild(dot);
    });
}

function predict(prediction) {
    // Start the rolling animation
    dice1Element.classList.add('rolling');
    dice2Element.classList.add('rolling');
    dice1Element.innerHTML = '?'; // Reset display
    dice2Element.innerHTML = '?';
    resultText.textContent = '';

    setTimeout(() => {
        // Stop the animation after a delay
        dice1Element.classList.remove('rolling');
        dice2Element.classList.remove('rolling');

        // Generate and display the dice values
        const dice1 = Math.floor(Math.random() * 6) + 1;
        const dice2 = Math.floor(Math.random() * 6) + 1;
        const sum = dice1 + dice2;

        drawDots(dice1Element, dice1);
        drawDots(dice2Element, dice2);

        let isWin = false;
        if (prediction === 'up' && sum > 7) {
            isWin = true;
        } else if (prediction === 'down' && sum < 7) {
            isWin = true;
        } else if (prediction === 'equal' && sum === 7) {
            isWin = true;
        }

        if (isWin) {
            const appreciationQuotes = [
                "Excellent! You've got the Midas touch.",
                "You're a natural! Great prediction.",
                "Bravo! A perfect read of the dice.",
                "Amazing! Your luck is on fire."
            ];
            resultText.textContent = appreciationQuotes[Math.floor(Math.random() * appreciationQuotes.length)];
            resultText.style.color = 'green';
        } else {
            const lostQuotes = [
                "It's not about how hard you hit, it's about how hard you can get hit and keep moving forward.",
                "The greatest glory in living lies not in never falling, but in rising every time we fall.",
                "Success is stumbling from failure to failure with no loss of enthusiasm.",
                "Failure is the opportunity to begin again more intelligently."
            ];
            resultText.textContent = lostQuotes[Math.floor(Math.random() * lostQuotes.length)];
            resultText.style.color = 'red';
        }
    }, 1000); // 1-second delay for the animation
}