const gameArea = document.getElementById('game-area');
const scoreElement = document.getElementById('score');
let score = 0;

function createBubble() {
    const bubble = document.createElement('div');
    bubble.classList.add('bubble');
    const x = Math.random() * (gameArea.clientWidth - 40);
    bubble.style.left = x + 'px';
    bubble.style.top = '0px';

    bubble.addEventListener('click', () => {
        score++;
        scoreElement.textContent = score;
        gameArea.removeChild(bubble);
    });

    gameArea.appendChild(bubble);
    moveBubble(bubble);
}

function moveBubble(bubble) {
    let top = 0;
    const interval = setInterval(() => {
        top += 2; // vitesse de descente
        bubble.style.top = top + 'px';
        if (top > gameArea.clientHeight - 40) {
            clearInterval(interval);
            if (gameArea.contains(bubble)) gameArea.removeChild(bubble);
        }
    }, 20);
}

// Générer des bulles toutes les 1 seconde
setInterval(createBubble, 1000);
