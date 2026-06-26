const splashScreen = document.querySelector('.splash-screen');
const gameSelect = document.getElementById('game-select');
const gameContainer = document.getElementById('game-container');
const startBtn = document.getElementById('start-btn');
const backBtn = document.getElementById('back-btn');
const gameCards = document.querySelectorAll('.game-card');

startBtn.addEventListener('click', () => {
    splashScreen.classList.add('hidden');
    gameSelect.classList.remove('hidden');
});

backBtn.addEventListener('click', () => {
    gameContainer.classList.add('hidden');
    gameContainer.innerHTML = '';
    gameSelect.classList.remove('hidden');
});

gameCards.forEach(card => {
    card.addEventListener('click', () => {
        const gameType = card.dataset.game;
        startGame(gameType);
    });
});

function startGame(gameType) {
    gameSelect.classList.add('hidden');
    gameContainer.classList.remove('hidden');
    
    const script = document.createElement('script');
    script.src = `js/game-${gameType}.js`;
    script.onload = () => {
        initGame(gameType);
    };
    document.body.appendChild(script);
}

function initGame(gameType) {
    switch(gameType) {
        case 'racing':
            initRacingGame();
            break;
        case 'frog':
            initFrogGame();
            break;
        case 'doodle':
            initDoodleGame();
            break;
    }
}

function showBackButton() {
    const backBtnContainer = document.createElement('div');
    backBtnContainer.style.position = 'absolute';
    backBtnContainer.style.top = '20px';
    backBtnContainer.style.left = '20px';
    backBtnContainer.style.zIndex = '1000';
    
    const btn = document.createElement('button');
    btn.textContent = '← 返回';
    btn.style.padding = '10px 20px';
    btn.style.fontSize = '16px';
    btn.style.background = 'rgba(255,255,255,0.9)';
    btn.style.border = 'none';
    btn.style.borderRadius = '20px';
    btn.style.cursor = 'pointer';
    btn.style.boxShadow = '0 2px 10px rgba(0,0,0,0.2)';
    
    btn.addEventListener('click', () => {
        gameContainer.classList.add('hidden');
        gameContainer.innerHTML = '';
        gameSelect.classList.remove('hidden');
    });
    
    gameContainer.appendChild(backBtnContainer);
    backBtnContainer.appendChild(btn);
}