let score = 0;
let streak = 0;
let currentAnswer = 0;
let isWaiting = false;
let currentMode = 'all'; 
let defaultLobbyColor = '#add8e6';

// --- PROFILE CUSTOMIZATION VARIABLES ---
let playerName = "Explorer";
let playerMascotEmoji = "🦖";
let playerMascotName = "Rex";
// ---------------------------------------

let gameLevel = 1;       
let difficultyStep = 0;  

const AudioContext = window.AudioContext || window.webkitAudioContext;
let audioCtx;

function playTone(freq1, freq2, type, duration) {
    if (!audioCtx) audioCtx = new AudioContext();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq1, audioCtx.currentTime);
    if (freq2) osc.frequency.exponentialRampToValueAtTime(freq2, audioCtx.currentTime + duration);
    gain.gain.setValueAtTime(0.3, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
}

const modeSettings = {
    '+': { title: '➕ Addition Quiz', color: '#4CAF50', shadow: '#388E3C', bg: '#e8f5e9' },
    '-': { title: '➖ Subtraction Quiz', color: '#F44336', shadow: '#D32F2F', bg: '#ffebee' },
    'x': { title: '✖️ Multiplication Quiz', color: '#FF9800', shadow: '#F57C00', bg: '#fff3e0' },
    '/': { title: '➗ Division Quiz', color: '#9C27B0', shadow: '#7B1FA2', bg: '#f3e5f5' },
    'place': { title: '🔢 Place Value Quiz', color: '#00BCD4', shadow: '#0097A7', bg: '#e0f7fa' },
    'all': { title: '🎲 Mixed Challenge', color: '#2196F3', shadow: '#1976D2', bg: '#e3f2fd' }
};

// --- PROFILE SETUP ENGINE ---
function selectAvatar(emoji, name) {
    playerMascotEmoji = emoji;
    playerMascotName = name;
    
    const cards = document.querySelectorAll('.avatar-card');
    cards.forEach(card => card.classList.remove('active'));
    
    // Find target clicked card element frame safely via event scope
    window.event.currentTarget.classList.add('active');
    playTone(500, 600, 'sine', 0.05);
}

function saveProfile() {
    const nameInput = document.getElementById('player-name-input').value.trim();
    if (nameInput !== "") {
        playerName = nameInput;
    }
    
    document.getElementById('menu-mascot-display').innerText = playerMascotEmoji;
    document.getElementById('menu-welcome-title').innerText = `Hello, ${playerName}! ✨`;
    document.getElementById('popup-mascot-emoji').innerText = playerMascotEmoji;
    
    document.getElementById('profile-board').style.display = 'none';
    document.getElementById('menu-board').style.display = 'block';
    
    triggerMascotSpeak(`Welcome, ${playerName}! I am ${playerMascotName}. Let's play math!`);
}
// -----------------------------

function triggerMascotSpeak(phrase) {
    const popup = document.getElementById('dino-popup');
    const popupText = document.getElementById('dino-text');
    popupText.innerText = phrase;
    popup.classList.add('show');

    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel(); 
        const utterance = new SpeechSynthesisUtterance(phrase);
        utterance.rate = 1.05; 
        utterance.pitch = playerMascotEmoji === '👸' ? 1.6 : 1.35; 
        window.speechSynthesis.speak(utterance);
    }
    setTimeout(() => { popup.classList.remove('show'); }, 2500);
}

function triggerMascotFeedback(isCorrect) {
    const bubble = document.querySelector('.speech-bubble');
    let phrase = "";
    if (isCorrect) {
        const phrases = [`Great job, ${playerName}!`, "You got it!", "Awesome choice!", "Perfect!", "Smart cookie!"];
        phrase = phrases[Math.floor(Math.random() * phrases.length)];
        bubble.style.borderColor = "#4CAF50"; 
    } else {
        const phrases = [`Oops, try again, ${playerName}!`, "Almost!", "You can do it!", "Keep trying!"];
        phrase = phrases[Math.floor(Math.random() * phrases.length)];
        bubble.style.borderColor = "#F44336"; 
    }
    triggerMascotSpeak(phrase);
}

function startGame(mode) {
    currentMode = mode;
    const settings = modeSettings[mode];
    document.getElementById('menu-board').style.display = 'none';
    document.getElementById('game-board').style.display = 'block';
    document.body.style.backgroundColor = settings.bg; 
    const banner = document.getElementById('quiz-banner');
    banner.innerText = settings.title;
    banner.style.backgroundColor = settings.color;
    
    streak = 0; gameLevel = 1; difficultyStep = 0;
    document.getElementById('streak-display').innerText = `🔥 ${streak}`;
    document.getElementById('level-display').innerText = `🎯 Lvl ${gameLevel}`;
    generateQuestion();
}

function goMenu() {
    document.body.style.backgroundColor = defaultLobbyColor;
    document.getElementById('menu-board').style.display = 'block';
    document.getElementById('game-board').style.display = 'none';
}

function launchParticles() {
    const emojis = ['⭐', '🎉', '✨', '🎈', '💖'];
    for (let i = 0; i < 8; i++) {
        const particle = document.createElement('div');
        particle.innerHTML = emojis[Math.floor(Math.random() * emojis.length)];
        particle.className = 'particle';
        particle.style.left = (Math.random() * 80 + 10) + 'vw';
        particle.style.top = '70vh';
        document.body.appendChild(particle);
        setTimeout(() => { particle.remove(); }, 1200);
    }
}

function shakeBoard() {
    const board = document.getElementById('game-board');
    board.classList.remove('shake');
    void board.offsetWidth; 
    board.classList.add('shake');
}

// --- MINI GAMES ENGINE ---
let minigameTimer; let activeLoopInterval; let mgScore = 0; let mgTime = 20; let currentMiniGameType = ''; let lastPlayedGame = '';

function startMiniGame() {
    document.getElementById('minigame-overlay').style.display = 'flex';
    mgScore = 0; mgTime = 20;
    document.getElementById('minigame-score').innerText = `🎯 ${mgScore}`;
    document.getElementById('minigame-time').innerText = `⏳ ${mgTime}s`;

    const gameOptions = ['grocery', 'coloring', 'baking', 'rescue'].filter(g => g !== lastPlayedGame);
    currentMiniGameType = gameOptions[Math.floor(Math.random() * gameOptions.length)];
    lastPlayedGame = currentMiniGameType; 
    
    setupSelectedMiniGame();

    minigameTimer = setInterval(() => {
        mgTime--;
        document.getElementById('minigame-time').innerText = `⏳ ${mgTime}s`;
        if (mgTime <= 0) endMiniGame();
    }, 1000);
}

function setupSelectedMiniGame() {
    const area = document.getElementById('minigame-area');
    area.innerHTML = ''; area.ontouchmove = area.onmousemove = null;
    
    if (currentMiniGameType === 'grocery') {
        document.getElementById('minigame-title').innerText = "🛒 GROCERY SHOPPING! 🛒";
        triggerMascotSpeak(`Drag the food items into my cart, ${playerName}!`);
        const cart = document.createElement('div');
        cart.className = 'grocery-cart'; cart.id = 'target-cart'; cart.innerText = '🛒';
        area.appendChild(cart);
        groceryTargetFood = getRandomFood(); updateGroceryInstruction();
        activeLoopInterval = setInterval(spawnGroceryItem, 900);

    } else if (currentMiniGameType === 'coloring') {
        document.getElementById('minigame-title').innerText = "🎨 MAGIC COLORING! 🎨";
        document.getElementById('minigame-instruction').innerText = "Swipe/Rub across grey dots to paint a canvas!";
        triggerMascotSpeak("Let's paint a pretty picture!");
        const colors = ['#FF4081', '#FFEB3B', '#4CAF50', '#2196F3', '#9C27B0', '#FF9800', '#00BCD4', '#E91E63'];
        const hiddenEmojis = ['🦁', '🦄', '🏰', '🌈', '🍦', '🐳', '🎸', '☀️'];
        const chosenPicture = hiddenEmojis[Math.floor(Math.random() * hiddenEmojis.length)];
        for (let i = 0; i < 20; i++) {
            const patch = document.createElement('div');
            patch.className = 'color-patch'; patch.innerText = chosenPicture; patch.style.color = 'rgba(0,0,0,0)'; 
            patch.style.left = (Math.random() * 80 + 5) + 'vw'; patch.style.top = (Math.random() * 55 + 5) + 'vh';
            let isColored = false;
            patch.ontouchmove = patch.onmousemove = function(e) {
                e.preventDefault();
                if (!isColored) {
                    isColored = true;
                    patch.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
                    patch.style.color = 'rgba(0,0,0,1)'; patch.style.transform = 'scale(1.15)';
                    mgScore += 15; score += 1;
                    document.getElementById('minigame-score').innerText = `🎯 ${mgScore}`;
                    document.getElementById('score-display').innerText = `⭐ ${score}`;
                    playTone(800, 1000, 'sine', 0.05);
                }
            };
            area.appendChild(patch);
        }
    } else if (currentMiniGameType === 'baking') {
        document.getElementById('minigame-title').innerText = "🧁 BAKING FRENZY! 🧁";
        triggerMascotSpeak("Help me find the right baking ingredients!");
        bakingTarget = ['🥚', '🍫', '🍓', '🥛'][Math.floor(Math.random() * 4)];
        document.getElementById('minigame-instruction').innerText = `Tap ONLY the ingredient: ${bakingTarget}`;
        activeLoopInterval = setInterval(spawnBakingItem, 500);

    } else if (currentMiniGameType === 'rescue') {
        document.getElementById('minigame-title').innerText = "🚑 HERO RESCUE! 🚑";
        document.getElementById('minigame-instruction').innerText = "Slide helicopter to rescue animals! Avoid storm clouds!";
        triggerMascotSpeak("Oh no! Steer the chopper to save the cute animals!");
        const chopper = document.createElement('div');
        chopper.className = 'player-rocket'; chopper.id = 'rescue-chopper'; chopper.innerText = '🚁'; chopper.style.left = '50vw';
        area.appendChild(chopper);
        area.ontouchmove = area.onmousemove = function(e) {
            e.preventDefault();
            const clientX = e.touches ? e.touches[0].clientX : e.clientX;
            let targetX = Math.max(40, Math.min(window.innerWidth - 40, clientX));
            chopper.style.left = `${targetX}px`;
        };
        activeLoopInterval = setInterval(spawnRescueObject, 500);
    }
}

let groceryTargetFood = ''; const foodPool = ['🍎', '🍕', '🍌', '🥕', '🍩', '🍔', '🍇'];
function getRandomFood() { return foodPool[Math.floor(Math.random() * foodPool.length)]; }
function updateGroceryInstruction() { document.getElementById('minigame-instruction').innerText = `Drag ONLY the item: ${groceryTargetFood}`; }

function spawnGroceryItem() {
    const area = document.getElementById('minigame-area'); const food = document.createElement('div'); const assignedFood = getRandomFood();
    food.innerText = assignedFood; food.className = 'draggable-food'; food.style.left = (Math.random() * 80 + 5) + 'vw'; food.style.top = '-60px'; food.style.transition = 'top 3s linear'; area.appendChild(food); setTimeout(() => { food.style.top = '55vh'; }, 30);
    let isDragging = false;
    function moveHandler(e) { if(!isDragging) return; const pageX = e.touches ? e.touches[0].pageX : e.pageX; const pageY = e.touches ? e.touches[0].pageY : e.pageY; food.style.transition = 'none'; food.style.left = `${pageX - 25}px`; food.style.top = `${pageY - 75}px`; }
    function endHandler() {
        isDragging = false; window.removeEventListener('mousemove', moveHandler); window.removeEventListener('touchmove', moveHandler); window.removeEventListener('mouseup', endHandler); window.removeEventListener('touchend', endHandler);
        const cartEl = document.getElementById('target-cart'); if(!cartEl) return; const cartRect = cartEl.getBoundingClientRect(); const foodRect = food.getBoundingClientRect(); const hit = !(foodRect.right < cartRect.left || foodRect.left > cartRect.right || foodRect.bottom < cartRect.top || foodRect.top > cartRect.bottom);
        if (hit) {
            if (assignedFood === groceryTargetFood) { mgScore += 30; score += 5; playTone(500, 800, 'sine', 0.15); groceryTargetFood = getRandomFood(); updateGroceryInstruction(); } else { playTone(220, 180, 'sawtooth', 0.2); }
            document.getElementById('minigame-score').innerText = `🎯 ${mgScore}`; document.getElementById('score-display').innerText = `⭐ ${score}`; food.remove();
        } else { food.style.transition = 'top 1s ease-in'; food.style.top = '110vh'; setTimeout(() => food.remove(), 1000); }
    }
    food.onmousedown = food.ontouchstart = function(e) { e.preventDefault(); isDragging = true; window.addEventListener('mousemove', moveHandler); window.addEventListener('touchmove', moveHandler, { passive: false }); window.addEventListener('mouseup', endHandler); window.addEventListener('touchend', endHandler); };
    setTimeout(() => { if(!isDragging && food.parentNode) food.remove(); }, 3200);
}

let bakingTarget = '';
function spawnBakingItem() {
    const area = document.getElementById('minigame-area'); const item = document.createElement('div'); item.className = 'falling-space-item';
    const ingredients = ['🥚', '🍫', '🍓', '🥛', '🥦', '🧅', '🌶️']; const assignedItem = ingredients[Math.floor(Math.random() * ingredients.length)];
    item.innerText = assignedItem; item.style.left = (Math.random() * 80 + 10) + 'vw'; item.style.top = '-60px'; const speed = Math.random() * 1.5 + 2; item.style.transition = `top ${speed}s linear`; area.appendChild(item); setTimeout(() => { item.style.top = '120vh'; }, 50);
    item.onmousedown = item.ontouchstart = function(e) {
        e.preventDefault();
        if (assignedItem === bakingTarget) {
            mgScore += 25; score += 3; playTone(700, 1000, 'sine', 0.1); item.innerText = '✨';
            if(Math.random() > 0.5) { bakingTarget = ['🥚', '🍫', '🍓', '🥛'][Math.floor(Math.random() * 4)]; document.getElementById('minigame-instruction').innerText = `Tap ONLY the ingredient: ${bakingTarget}`; }
        } else { mgScore = Math.max(0, mgScore - 15); playTone(200, 150, 'sawtooth', 0.2); item.innerText = '❌'; }
        document.getElementById('minigame-score').innerText = `🎯 ${mgScore}`; document.getElementById('score-display').innerText = `⭐ ${score}`; setTimeout(() => item.remove(), 200);
    };
    setTimeout(() => { if (item.parentNode) item.remove(); }, speed * 1000);
}

function spawnRescueObject() {
    const area = document.getElementById('minigame-area'); const obj = document.createElement('div'); obj.className = 'falling-space-item';
    const isAnimal = Math.random() > 0.4; obj.innerText = isAnimal ? ['🐶', '🐱', '🐰', '🐹'][Math.floor(Math.random()*4)] : '☁️'; obj.style.left = (Math.random() * 85 + 5) + 'vw'; obj.style.top = '-50px'; area.appendChild(obj);
    let currentTop = -50; const fallSpeed = Math.random() * 3 + 4;
    const frameInterval = setInterval(() => {
        currentTop += fallSpeed; obj.style.top = `${currentTop}px`; const chopper = document.getElementById('rescue-chopper'); if (!chopper) { clearInterval(frameInterval); return; }
        const cRect = chopper.getBoundingClientRect(); const oRect = obj.getBoundingClientRect(); const hit = !(oRect.right < cRect.left || oRect.left > cRect.right || oRect.bottom < cRect.top || oRect.top > cRect.bottom);
        if (hit) {
            clearInterval(frameInterval); obj.remove();
            if (isAnimal) { mgScore += 25; score += 3; playTone(850, 1150, 'sine', 0.08); } else { mgScore = Math.max(0, mgScore - 20); playTone(150, 100, 'sawtooth', 0.3); }
            document.getElementById('minigame-score').innerText = `🎯 ${mgScore}`; document.getElementById('score-display').innerText = `⭐ ${score}`;
        }
        if (currentTop > window.innerHeight) { clearInterval(frameInterval); obj.remove(); }
    }, 30);
}

function endMiniGame() {
    clearInterval(minigameTimer); clearInterval(activeLoopInterval); const area = document.getElementById('minigame-area'); area.innerHTML = ''; area.ontouchmove = area.onmousemove = null; document.getElementById('minigame-overlay').style.display = 'none';
    triggerMascotSpeak(`Amazing scores, ${playerName}! You scored ${mgScore} extra bonus points!`); setTimeout(generateQuestion, 2200);
}

// --- ADAPTIVE GENERATION LOOP ---
const surpriseColors = ["#ffb6c1", "#e6e6fa", "#98fb98", "#fffacd", "#ffa07a", "#e0ffff"];
const surprises = [
    { emoji: "🦄", text: "You unlocked a magical dancing unicorn! ✨" },
    { emoji: "🚀", text: "Your rocket ship blasted off to space! 🚀💫" },
    { emoji: "🐼", text: "A cute panda shares a bamboo snack! 🐼" },
    { emoji: "🧜‍♀️", text: "A beautiful mermaid waves hello! 🌊🐠" }
];

function generateQuestion() {
    isWaiting = false; let op;
    if (currentMode === 'all') { const ops = ['+', '-', 'x', '/', 'place']; op = ops[Math.floor(Math.random() * ops.length)]; } else { op = currentMode; }
    let options = []; const activeSetting = modeSettings[op === 'place' ? 'place' : op]; const buttonColor = activeSetting.color; const buttonShadow = activeSetting.shadow;
    let baseMin = 1; let baseMax = 5 + (gameLevel * 5) + difficultyStep; 

    if (op === 'place') {
        let num = 0; let places = ['Ones', 'Tens'];
        if (gameLevel === 1) { num = Math.floor(Math.random() * 90) + 10; places = ['Tens', 'Ones']; } 
        else if (gameLevel === 2) { num = Math.floor(Math.random() * 900) + 100; places = ['Hundreds', 'Tens', 'Ones']; } 
        else { num = Math.floor(Math.random() * 9000) + 1000; places = ['Thousands', 'Hundreds', 'Tens', 'Ones']; }
        const numStr = num.toString(); const targetPlace = places[Math.floor(Math.random() * places.length)];
        if (targetPlace === 'Thousands') currentAnswer = parseInt(numStr[0]);
        else if (targetPlace === 'Hundreds') currentAnswer = numStr.length === 4 ? parseInt(numStr[1]) : parseInt(numStr[0]);
        else if (targetPlace === 'Tens') currentAnswer = numStr.length === 4 ? parseInt(numStr[2]) : (numStr.length === 3 ? parseInt(numStr[1]) : parseInt(numStr[0]));
        else if (targetPlace === 'Ones') currentAnswer = parseInt(numStr[numStr.length - 1]);

        document.getElementById('question-display').innerHTML = `<span style="font-size: 22px; color: #ff4081; font-weight:bold;">Find the ${targetPlace} digit in:</span><br><span style="font-size: 54px; letter-spacing: 2px;">${num}</span>`;
        options = [currentAnswer];
        while(options.length < 4) { let fakeAns = Math.floor(Math.random() * 10); if (!options.includes(fakeAns)) options.push(fakeAns); }
    } else {
        let a, b;
        if (op === '+') { a = Math.floor(Math.random() * baseMax) + baseMin; b = Math.floor(Math.random() * baseMax) + baseMin; currentAnswer = a + b; } 
        else if (op === '-') { a = Math.floor(Math.random() * (baseMax * 1.5)) + 5; b = Math.floor(Math.random() * baseMax) + baseMin; if (a < b) { let temp = a; a = b; b = temp; } currentAnswer = a - b; } 
        else if (op === 'x') { let multMax = Math.min(12, 3 + gameLevel + Math.floor(difficultyStep / 3)); a = Math.floor(Math.random() * multMax) + 1; b = Math.floor(Math.random() * multMax) + 1; currentAnswer = a * b; } 
        else if (op === '/') { let divMax = Math.min(10, 2 + gameLevel + Math.floor(difficultyStep / 4)); b = Math.floor(Math.random() * divMax) + 1; currentAnswer = Math.floor(Math.random() * divMax) + 1; a = b * currentAnswer; }

        document.getElementById('question-display').innerHTML = `<span style="font-size: 56px;">${a} ${op} ${b}</span>`;
        options = [currentAnswer];
        while(options.length < 4) { let variance = Math.max(5, Math.floor(currentAnswer * 0.4)); let fakeAns = currentAnswer + (Math.floor(Math.random() * (variance * 2)) - variance); if (fakeAns !== currentAnswer && fakeAns >= 0 && !options.includes(fakeAns)) options.push(fakeAns); }
    }
    
    options.sort(() => Math.random() - 0.5); const gameBtns = document.querySelectorAll('#options-container .option-btn');
    for(let i = 0; i < 4; i++) { gameBtns[i].innerText = options[i]; gameBtns[i].style.backgroundColor = buttonColor; gameBtns[i].style.boxShadow = `0 6px ${buttonShadow}`; }
}

function checkAnswer(selectedAns) {
    if (isWaiting) return; 
    const userAns = parseInt(selectedAns); isWaiting = true; 

    if (userAns === currentAnswer) {
        score += 10; streak += 1; difficultyStep += 2; 
        
        if (streak > 0 && streak % 3 === 0) {
            gameLevel++; document.getElementById('level-display').innerText = `🎯 Lvl ${gameLevel}`;
            triggerMascotSpeak(`Level up, ${playerName}! Welcome to Level ${gameLevel}! 🎉`);
        } else {
            triggerMascotFeedback(true);
        }

        document.getElementById('score-display').innerText = `⭐ ${score}`;
        document.getElementById('streak-display').innerText = `🔥 ${streak}`;
        launchParticles();

        if (streak > 0 && streak % 10 === 0) { setTimeout(showSurprise, 1500); } 
        else if (streak > 0 && streak % 3 === 0) { setTimeout(startMiniGame, 1800); } 
        else { setTimeout(generateQuestion, 1800); }
    } else {
        streak = 0; difficultyStep = Math.max(0, difficultyStep - 3); 
        if (gameLevel > 1) {
            gameLevel--; 
            triggerMascotSpeak(`Let's adjust, ${playerName}! Here is a nicer one.`);
        } else {
            triggerMascotFeedback(false);
        }
        
        document.getElementById('streak-display').innerText = `🔥 ${streak}`;
        document.getElementById('level-display').innerText = `🎯 Lvl ${gameLevel}`;
        shakeBoard();
        
        setTimeout(() => { isWaiting = false; generateQuestion(); }, 1800);
    }
}

function showSurprise() {
    const randomSurprise = surprises[Math.floor(Math.random() * surprises.length)];
    document.getElementById('surprise-emoji').innerText = randomSurprise.emoji;
    document.getElementById('surprise-text').innerText = randomSurprise.text;
    const randomColor = surpriseColors[Math.floor(Math.random() * surpriseColors.length)];
    document.body.style.backgroundColor = randomColor;
    document.getElementById('surprise-modal').style.display = 'flex';
}

function closeModal() {
    document.getElementById('surprise-modal').style.display = 'none';
    document.body.style.backgroundColor = modeSettings[currentMode].bg;
    generateQuestion();
}