<<<<<<< HEAD
let score = 0, streak = 0, diamonds = 0, currentAnswer = 0, isWaiting = false;
let currentMode = 'all', defaultLobbyColor = '#add8e6', isMuted = false;
let playerName = "Explorer", playerMascotEmoji = "🦖", playerMascotName = "Rex";
let gameLevel = 1, difficultyStep = 0;
=======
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
>>>>>>> 6dadcf9751b7538408717b0d4b24e0bad005d836

const AudioContext = window.AudioContext || window.webkitAudioContext;
let audioCtx;

<<<<<<< HEAD
function toggleMute() {
    isMuted = !isMuted;
    const muteBtn = document.getElementById('mute-btn');
    if (muteBtn) muteBtn.innerText = isMuted ? '🔇' : '🔊';
    if (isMuted && 'speechSynthesis' in window) window.speechSynthesis.cancel();
}

function playTone(freq1, freq2, type, duration) {
    if (isMuted) return;
    try {
        if (!audioCtx) audioCtx = new AudioContext();
        if (audioCtx.state === 'suspended') audioCtx.resume();
        const osc = audioCtx.createOscillator(); const gain = audioCtx.createGain();
        osc.type = type; osc.frequency.setValueAtTime(freq1, audioCtx.currentTime);
        if (freq2) osc.frequency.exponentialRampToValueAtTime(freq2, audioCtx.currentTime + duration);
        gain.gain.setValueAtTime(0.3, audioCtx.currentTime); gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
        osc.connect(gain); gain.connect(audioCtx.destination); osc.start(); osc.stop(audioCtx.currentTime + duration);
    } catch (e) { console.log("Audio skipped."); }
}

const modeSettings = {
    '+': { title: '➕ Addition', color: '#4CAF50', shadow: '#2E7D32', bg: '#e8f5e9' },
    '-': { title: '➖ Subtraction', color: '#F44336', shadow: '#C62828', bg: '#ffebee' },
    'x': { title: '✖️ Multiplication', color: '#FF9800', shadow: '#EF6C00', bg: '#fff3e0' },
    '/': { title: '➗ Division', color: '#9C27B0', shadow: '#6A1B9A', bg: '#f3e5f5' },
    'place': { title: '🔢 Place Value', color: '#00BCD4', shadow: '#00838F', bg: '#e0f7fa' },
    'all': { title: '🎲 Mixed Challenge', color: '#2196F3', shadow: '#1565C0', bg: '#e3f2fd' }
};

function selectAvatar(emoji, name) {
    playerMascotEmoji = emoji; playerMascotName = name;
    document.querySelectorAll('.avatar-card').forEach(c => c.classList.remove('active'));
    if (window.event && window.event.currentTarget) window.event.currentTarget.classList.add('active');
=======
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
>>>>>>> 6dadcf9751b7538408717b0d4b24e0bad005d836
    playTone(500, 600, 'sine', 0.05);
}

function saveProfile() {
<<<<<<< HEAD
    const nameInput = document.getElementById('player-name-input');
    if (nameInput && nameInput.value.trim() !== "") playerName = nameInput.value.trim();
    document.getElementById('menu-mascot-display').innerText = playerMascotEmoji;
    document.getElementById('menu-welcome-title').innerText = `Hello, ${playerName}! ✨`;
    document.getElementById('popup-mascot-emoji').innerText = playerMascotEmoji;
    document.getElementById('profile-board').style.display = 'none';
    document.getElementById('menu-board').style.display = 'block';
    triggerMascotSpeak(`Welcome! Let's play math!`);
}
=======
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
>>>>>>> 6dadcf9751b7538408717b0d4b24e0bad005d836

function triggerMascotSpeak(phrase) {
    const popup = document.getElementById('dino-popup');
    const popupText = document.getElementById('dino-text');
<<<<<<< HEAD
    if (!popup || !popupText) return;
    
    popupText.innerText = phrase; popup.classList.add('show');
    if (!isMuted && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel(); 
        const utterance = new SpeechSynthesisUtterance(phrase);
        utterance.rate = 1.05; utterance.pitch = playerMascotEmoji === '👸' ? 1.6 : 1.35; 
=======
    popupText.innerText = phrase;
    popup.classList.add('show');

    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel(); 
        const utterance = new SpeechSynthesisUtterance(phrase);
        utterance.rate = 1.05; 
        utterance.pitch = playerMascotEmoji === '👸' ? 1.6 : 1.35; 
>>>>>>> 6dadcf9751b7538408717b0d4b24e0bad005d836
        window.speechSynthesis.speak(utterance);
    }
    setTimeout(() => { popup.classList.remove('show'); }, 2500);
}

function triggerMascotFeedback(isCorrect) {
    const bubble = document.querySelector('.speech-bubble');
    let phrase = "";
    if (isCorrect) {
<<<<<<< HEAD
        phrase = ["Great job!", "You got it!", "Awesome choice!", "Perfect!", "Smart cookie!"][Math.floor(Math.random() * 5)];
        if (bubble) bubble.style.borderColor = "#4CAF50"; 
    } else {
        phrase = ["Oops, try again!", "Almost!", "You can do it!", "Keep trying!"][Math.floor(Math.random() * 4)];
        if (bubble) bubble.style.borderColor = "#F44336"; 
=======
        const phrases = [`Great job, ${playerName}!`, "You got it!", "Awesome choice!", "Perfect!", "Smart cookie!"];
        phrase = phrases[Math.floor(Math.random() * phrases.length)];
        bubble.style.borderColor = "#4CAF50"; 
    } else {
        const phrases = [`Oops, try again, ${playerName}!`, "Almost!", "You can do it!", "Keep trying!"];
        phrase = phrases[Math.floor(Math.random() * phrases.length)];
        bubble.style.borderColor = "#F44336"; 
>>>>>>> 6dadcf9751b7538408717b0d4b24e0bad005d836
    }
    triggerMascotSpeak(phrase);
}

function startGame(mode) {
<<<<<<< HEAD
    currentMode = mode; const settings = modeSettings[mode];
    document.getElementById('menu-board').style.display = 'none'; 
    document.getElementById('game-board').style.display = 'block';
    document.body.style.backgroundColor = settings.bg; 
    const banner = document.getElementById('quiz-banner');
    if (banner) { banner.innerText = settings.title; banner.style.backgroundColor = settings.color; }
    streak = 0; gameLevel = 1; difficultyStep = 0;
    updateStatsDisplay(); generateQuestion();
=======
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
>>>>>>> 6dadcf9751b7538408717b0d4b24e0bad005d836
}

function goMenu() {
    document.body.style.backgroundColor = defaultLobbyColor;
<<<<<<< HEAD
    document.getElementById('menu-board').style.display = 'block'; 
    document.getElementById('game-board').style.display = 'none';
}

function updateStatsDisplay() {
    const scoreEl = document.getElementById('score-display');
    const diamondEl = document.getElementById('diamond-display');
    const levelEl = document.getElementById('level-display');
    const streakEl = document.getElementById('streak-display');

    if (scoreEl) scoreEl.innerText = `⭐ ${score}`;
    if (diamondEl) diamondEl.innerText = `💎 ${diamonds}`;
    if (levelEl) levelEl.innerText = `🎯 Lvl ${gameLevel}`;
    
    if (streakEl) {
        streakEl.innerHTML = `🔥 ${streak} <span id="combo-multiplier" class="combo-text"></span>`;
        const comboDisplay = document.getElementById('combo-multiplier');
        if (streak >= 5 && comboDisplay) {
            comboDisplay.innerText = `x${Math.min(3, 1 + Math.floor(streak / 5))}!`;
            comboDisplay.style.display = 'inline-block';
        } else if (comboDisplay) { 
            comboDisplay.style.display = 'none'; 
        }
    }
}

function showSurprise() {
    const surprises = [
        { emoji: "🦄", text: "You unlocked a magical dancing unicorn! ✨" },
        { emoji: "🚀", text: "Your rocket ship blasted off to space! 🚀💫" },
        { emoji: "🐼", text: "A cute panda shares a bamboo snack! 🐼" },
        { emoji: "🧜‍♀️", text: "A beautiful mermaid waves hello! 🌊🐠" }
    ];
    const surprise = surprises[Math.floor(Math.random() * surprises.length)];
    
    if (typeof Swal !== 'undefined') {
        Swal.fire({
            title: '🎁 10 IN A ROW! 🎁',
            html: `<div style="font-size: 80px; margin: 20px 0;">${surprise.emoji}</div><p style="font-family: Nunito; font-weight:bold; font-size: 18px;">${surprise.text}</p>`,
            confirmButtonText: 'Keep Playing! 🌟',
            confirmButtonColor: '#ff4081'
        }).then(() => { generateQuestion(); });
        
        if (typeof confetti !== 'undefined') confetti({ particleCount: 150, spread: 90, origin: { y: 0.6 } });
    } else {
        triggerMascotSpeak("10 in a row! You are a genius!");
        generateQuestion();
    }
}

// --- MINI GAMES ENGINE ---
let minigameTimer, activeLoopInterval, mgScore = 0, mgTime = 20, currentMiniGameType = '';
let playedGamesHistory = []; 
let isMinigameActive = false;
let spellingHistory = [];
let activeSelectedTopping = '🍓';

function startMiniGame() {
    isMinigameActive = true;
    document.getElementById('question-display').innerHTML = "..."; 
    document.getElementById('minigame-overlay').style.display = 'flex';
    
=======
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
>>>>>>> 6dadcf9751b7538408717b0d4b24e0bad005d836
    mgScore = 0; mgTime = 20;
    document.getElementById('minigame-score').innerText = `🎯 ${mgScore}`;
    document.getElementById('minigame-time').innerText = `⏳ ${mgTime}s`;

<<<<<<< HEAD
    const allGames = ['balloon', 'scratch', 'cake', 'differences', 'snake', 'spelling', 'riddle'];
    const availableGames = allGames.filter(g => !playedGamesHistory.includes(g));
    
    currentMiniGameType = availableGames[Math.floor(Math.random() * availableGames.length)];
    playedGamesHistory.push(currentMiniGameType);
    if (playedGamesHistory.length > 5) { playedGamesHistory.shift(); }
=======
    const gameOptions = ['grocery', 'coloring', 'baking', 'rescue'].filter(g => g !== lastPlayedGame);
    currentMiniGameType = gameOptions[Math.floor(Math.random() * gameOptions.length)];
    lastPlayedGame = currentMiniGameType; 
>>>>>>> 6dadcf9751b7538408717b0d4b24e0bad005d836
    
    setupSelectedMiniGame();

    minigameTimer = setInterval(() => {
<<<<<<< HEAD
        mgTime--; 
        const timeEl = document.getElementById('minigame-time');
        if (timeEl) timeEl.innerText = `⏳ ${mgTime}s`;
=======
        mgTime--;
        document.getElementById('minigame-time').innerText = `⏳ ${mgTime}s`;
>>>>>>> 6dadcf9751b7538408717b0d4b24e0bad005d836
        if (mgTime <= 0) endMiniGame();
    }, 1000);
}

function setupSelectedMiniGame() {
<<<<<<< HEAD
    const area = document.getElementById('minigame-area'); 
    if (!area) return;
    area.innerHTML = ''; area.ontouchmove = area.onmousemove = area.ontouchstart = area.ontouchend = null;
    
    if (currentMiniGameType === 'balloon') {
        document.getElementById('minigame-title').innerText = "🎈 BALLOON POP! 🎈";
        groceryTargetFood = ['🎈', '🎁', '⭐', '💖'][Math.floor(Math.random() * 4)];
        document.getElementById('minigame-instruction').innerText = `Pop ONLY the: ${groceryTargetFood}`;
        activeLoopInterval = setInterval(spawnSlowBalloon, 900);
        
    } else if (currentMiniGameType === 'scratch') {
        document.getElementById('minigame-title').innerText = "🎨 MAGIC SCRATCH-OFF! 🎨";
        document.getElementById('minigame-instruction').innerText = "Rub your finger to reveal the hidden picture!";
        const container = document.createElement('div'); container.className = 'scratch-container';
        container.innerText = ['🦁', '🦄', '🏰', '🌈', '🍦', '🐳'][Math.floor(Math.random() * 6)];
        const grid = document.createElement('div'); grid.className = 'scratch-grid';
        for(let i=0; i<48; i++) {
            const block = document.createElement('div'); block.className = 'scratch-block';
            let scratched = false;
            block.ontouchmove = block.onmousemove = function(e) {
                e.preventDefault(); if (!scratched) { scratched = true; block.style.opacity = '0'; mgScore+=5; score+=1; document.getElementById('minigame-score').innerText = `🎯 ${mgScore}`; updateStatsDisplay(); }
            }; grid.appendChild(block);
        }
        container.appendChild(grid); area.appendChild(container);
        
    } else if (currentMiniGameType === 'cake') {
        document.getElementById('minigame-title').innerText = "🎂 DECORATE THE CAKE! 🎂";
        document.getElementById('minigame-instruction').innerText = "Tap a topping item, then decorate the giant cake!";
        const wrapper = document.createElement('div'); wrapper.className = 'cake-station';
        const cake = document.createElement('div'); cake.className = 'cake-display'; cake.innerText = '🎂';
        wrapper.appendChild(cake);
        const toppings = ['🍓', '🍫', '🍒', '🕯️', '🍪'];
        const bar = document.createElement('div'); bar.className = 'topping-bar';
        activeSelectedTopping = '🍓';
        toppings.forEach((top, idx) => {
            const btn = document.createElement('div'); btn.className = 'topping-selector' + (idx === 0 ? ' selected' : ''); btn.innerText = top;
            btn.onclick = btn.ontouchstart = function(e) {
                e.preventDefault(); document.querySelectorAll('.topping-selector').forEach(b => b.classList.remove('selected'));
                btn.classList.add('selected'); activeSelectedTopping = top; playTone(600, 750, 'sine', 0.05);
            }; bar.appendChild(btn);
        });
        wrapper.appendChild(bar); area.appendChild(wrapper);
        cake.onclick = cake.ontouchstart = function(e) {
            e.preventDefault(); mgScore += 20; score += 1; document.getElementById('minigame-score').innerText = `🎯 ${mgScore}`; updateStatsDisplay(); playTone(900, 1200, 'sine', 0.06);
            const rect = cake.getBoundingClientRect(); const clientX = e.touches ? e.touches[0].clientX : e.clientX; const clientY = e.touches ? e.touches[0].clientY : e.clientY;
            const toppingElement = document.createElement('span'); toppingElement.className = 'cake-placed-topping'; toppingElement.innerText = activeSelectedTopping;
            toppingElement.style.left = `${clientX - rect.left}px`; toppingElement.style.top = `${clientY - rect.top}px`; cake.appendChild(toppingElement);
        };

    } else if (currentMiniGameType === 'differences') {
        document.getElementById('minigame-title').innerText = "🔍 SPOT THE DIFFERENCE! 🔍";
        document.getElementById('minigame-instruction').innerText = "Find the emoji that doesn't belong!";
        generateSplitDifferencePuzzle();
        
    } else if (currentMiniGameType === 'snake') {
        document.getElementById('minigame-title').innerText = "🐍 SNAKE RUN! 🐍";
        document.getElementById('minigame-instruction').innerText = "Swipe anywhere or use buttons to move!";
        initSnakeGame(area);

    } else if (currentMiniGameType === 'spelling') {
        document.getElementById('minigame-title').innerText = "🐝 RAPID SPELLING BEE! 🐝";
        document.getElementById('minigame-instruction').innerText = "Spell as many words as you can!";
        generateSpellingBee();

    } else if (currentMiniGameType === 'riddle') {
        document.getElementById('minigame-title').innerText = "🤔 FUNNY RIDDLES! 🤔";
        document.getElementById('minigame-instruction').innerText = "Solve the riddle to win diamonds!";
        generateRiddle();
    }
}

function generateSpellingBee() {
    if (!isMinigameActive) return;
    const area = document.getElementById('minigame-area'); area.innerHTML = '';
    const dictionary = [{ word: "apple", emoji: "🍎" }, { word: "dog", emoji: "🐶" }, { word: "cat", emoji: "🐱" }, { word: "sun", emoji: "☀️" }, { word: "star", emoji: "⭐" }, { word: "tree", emoji: "🌳" }, { word: "fish", emoji: "🐟" }, { word: "book", emoji: "📘" }];
    let filteredPool = dictionary.filter(item => !spellingHistory.includes(item.word));
    if (filteredPool.length === 0) { spellingHistory = []; filteredPool = dictionary; }
    const target = filteredPool[Math.floor(Math.random() * filteredPool.length)];
    spellingHistory.push(target.word);
    
    const container = document.createElement('div'); container.style.display = 'flex'; container.style.flexDirection = 'column'; container.style.alignItems = 'center'; container.style.gap = '10px';
    const emojiDisp = document.createElement('div'); emojiDisp.style.fontSize = '120px'; emojiDisp.innerText = target.emoji; container.appendChild(emojiDisp);
    const inputField = document.createElement('input'); inputField.type = 'text'; inputField.placeholder = 'Type here...'; inputField.className = 'spelling-input'; container.appendChild(inputField);
    const checkBtn = document.createElement('button'); checkBtn.innerText = 'Check ✔️'; checkBtn.className = 'option-btn'; checkBtn.style.width = '80%'; checkBtn.style.marginTop = '10px';
    checkBtn.onclick = function() {
        if (inputField.value.trim().toLowerCase() === target.word) {
            diamonds += 1; mgScore += 50; score += 5; updateStatsDisplay(); playTone(900, 1300, 'sine', 0.2);
            if (typeof confetti !== 'undefined') confetti({ particleCount: 50, spread: 40, origin: { y: 0.6 } });
            setTimeout(generateSpellingBee, 1000); 
        } else { playTone(200, 150, 'sawtooth', 0.3); inputField.value = ''; }
    }; container.appendChild(checkBtn); area.appendChild(container);
}

function generateRiddle() {
    if (!isMinigameActive) return;
    const area = document.getElementById('minigame-area'); area.innerHTML = '';
    const riddles = [
        { q: "What has to be broken before you can use it?", a: "An egg 🥚", bad: ["A window 🪟", "A glass 🥛"] },
        { q: "I’m tall when young, short when old. What am I?", a: "A candle 🕯️", bad: ["A tree 🌳", "A person 🧍"] },
        { q: "What has hands but cannot clap?", a: "A clock 🕰️", bad: ["A robot 🤖", "A doll 🎎"] },
        { q: "What has a head and a tail but no body?", a: "A coin 🪙", bad: ["A snake 🐍", "A worm 🪱"] }
    ];
    const riddle = riddles[Math.floor(Math.random() * riddles.length)];
    const container = document.createElement('div'); container.style.display = 'flex'; container.style.flexDirection = 'column'; container.style.alignItems = 'center'; container.style.gap = '12px';
    const qText = document.createElement('div'); qText.style.fontSize = '24px'; qText.style.fontWeight = '900'; qText.style.color = '#2c3e50'; qText.style.textAlign = 'center'; qText.innerText = riddle.q; container.appendChild(qText);
    const options = [riddle.a, ...riddle.bad].sort(() => Math.random() - 0.5);
    options.forEach(opt => {
        const btn = document.createElement('button'); btn.className = 'riddle-btn'; btn.innerText = opt;
        btn.onclick = function() {
            if(opt === riddle.a) {
                mgScore += 50; diamonds += 1; score += 5; updateStatsDisplay(); playTone(900, 1300, 'sine', 0.12);
                if (typeof confetti !== 'undefined') confetti({ particleCount: 50, spread: 40 });
                btn.style.backgroundColor = '#4CAF50'; setTimeout(generateRiddle, 1000); 
            } else { playTone(200, 150, 'sawtooth', 0.3); btn.style.opacity = '0.5'; btn.disabled = true; }
        }; container.appendChild(btn);
    }); area.appendChild(container);
}

function generateSplitDifferencePuzzle() {
    if (!isMinigameActive) return;
    const area = document.getElementById('minigame-area'); if(!area) return; area.innerHTML = '';
    const container = document.createElement('div'); container.className = 'diff-container';
    const currentSet = [{ normal: '🐶', odd: '🦊' }, { normal: '🍎', odd: '🍅' }, { normal: '🚗', odd: '🚕' }, { normal: '🌲', odd: '🌳' }, { normal: '⚽', odd: '🏀' }, { normal: '🍦', odd: '🧁' }][Math.floor(Math.random() * 6)];
    const hiddenIndex = Math.floor(Math.random() * 9); 
    const leftPanel = document.createElement('div'); leftPanel.className = 'diff-panel';
    for(let i=0; i<9; i++) { const cell = document.createElement('div'); cell.className = 'diff-item'; cell.innerText = currentSet.normal; leftPanel.appendChild(cell); }
    const rightPanel = document.createElement('div'); rightPanel.className = 'diff-panel';
    for(let i=0; i<9; i++) {
        const cell = document.createElement('div'); cell.className = 'diff-item';
        if (i === hiddenIndex) {
            cell.innerText = currentSet.odd;
            cell.onclick = cell.ontouchstart = function(e) {
                e.preventDefault(); mgScore += 50; score += 5; document.getElementById('minigame-score').innerText = `🎯 ${mgScore}`; updateStatsDisplay();
                playTone(900, 1300, 'sine', 0.12); if (typeof confetti !== 'undefined') confetti({ particleCount: 50, spread: 40 }); cell.innerText = '🎉'; setTimeout(generateSplitDifferencePuzzle, 600); 
            };
        } else {
            cell.innerText = currentSet.normal;
            cell.onclick = cell.ontouchstart = function(e) { e.preventDefault(); playTone(200, 150, 'sawtooth', 0.2); cell.style.transform = 'scale(0.8)'; setTimeout(() => cell.style.transform = 'scale(1)', 200); };
        } rightPanel.appendChild(cell);
    } container.appendChild(leftPanel); container.appendChild(rightPanel); area.appendChild(container);
}

let groceryTargetFood = ''; 
function spawnSlowBalloon() {
    if (!isMinigameActive) return;
    const area = document.getElementById('minigame-area'); if(!area) return;
    const balloon = document.createElement('div'); const assignedItem = ['🎈', '🎁', '⭐', '💖'][Math.floor(Math.random() * 4)];
    balloon.innerText = assignedItem; balloon.className = 'falling-space-item'; balloon.style.left = (Math.random() * 80 + 10) + 'vw'; balloon.style.bottom = '-80px';
    const driftSpeed = Math.random() * 2 + 4; balloon.style.transition = `bottom ${driftSpeed}s ease-out`; area.appendChild(balloon); setTimeout(() => { balloon.style.bottom = '110vh'; }, 50);
    balloon.onmousedown = balloon.ontouchstart = function(e) {
        e.preventDefault();
        if (assignedItem === groceryTargetFood) {
            mgScore += 35; score += 4; playTone(700, 1000, 'sine', 0.1); balloon.innerText = '💥';
            if(Math.random() * 0.4) { groceryTargetFood = ['🎈', '🎁', '⭐', '💖'][Math.floor(Math.random() * 4)]; document.getElementById('minigame-instruction').innerText = `Pop ONLY the: ${groceryTargetFood}`; }
        } else { mgScore = Math.max(0, mgScore - 15); playTone(200, 150, 'sawtooth', 0.15); balloon.innerText = '❌'; }
        document.getElementById('minigame-score').innerText = `🎯 ${mgScore}`; updateStatsDisplay(); setTimeout(() => { if(balloon.parentNode) balloon.remove(); }, 200);
    }; setTimeout(() => { if (balloon.parentNode) balloon.remove(); }, driftSpeed * 1000);
}

let snakeDir = {x: 1, y: 0}; let snakeTrail = []; let snakeApple = {x: 7, y: 5};
function initSnakeGame(area) {
    const wrapper = document.createElement('div'); wrapper.className = 'snake-wrapper';
    const grid = document.createElement('div'); grid.className = 'snake-game-area'; wrapper.appendChild(grid);
    const controls = document.createElement('div'); controls.className = 'snake-controls';
    controls.innerHTML = `<button class="snake-btn snake-up" onclick="if(snakeDir.y===0) snakeDir={x:0, y:-1}">⬆️</button><button class="snake-btn snake-left" onclick="if(snakeDir.x===0) snakeDir={x:-1, y:0}">⬅️</button><button class="snake-btn snake-down" onclick="if(snakeDir.y===0) snakeDir={x:0, y:1}">⬇️</button><button class="snake-btn snake-right" onclick="if(snakeDir.x===0) snakeDir={x:1, y:0}">➡️</button>`;
    wrapper.appendChild(controls); area.appendChild(wrapper);

    let startX = 0, startY = 0;
    area.ontouchstart = function(e) { startX = e.touches[0].clientX; startY = e.touches[0].clientY; };
    area.ontouchend = function(e) {
        let diffX = e.changedTouches[0].clientX - startX; let diffY = e.changedTouches[0].clientY - startY;
        if (Math.abs(diffX) > Math.abs(diffY)) { if (diffX > 30 && snakeDir.x === 0) snakeDir = {x: 1, y: 0}; else if (diffX < -30 && snakeDir.x === 0) snakeDir = {x: -1, y: 0}; } 
        else { if (diffY > 30 && snakeDir.y === 0) snakeDir = {x: 0, y: 1}; else if (diffY < -30 && snakeDir.y === 0) snakeDir = {x: 0, y: -1}; }
    };
    document.onkeydown = function(e) {
        if(e.key === 'ArrowUp' && snakeDir.y === 0) snakeDir = {x:0, y:-1}; if(e.key === 'ArrowDown' && snakeDir.y === 0) snakeDir = {x:0, y:1}; if(e.key === 'ArrowLeft' && snakeDir.x === 0) snakeDir = {x:-1, y:0}; if(e.key === 'ArrowRight' && snakeDir.x === 0) snakeDir = {x:1, y:0};
    };
    snakeTrail = [{x: 2, y: 5}, {x: 3, y: 5}, {x: 4, y: 5}]; snakeDir = {x: 1, y: 0}; snakeApple = { x: Math.floor(Math.random() * 10), y: Math.floor(Math.random() * 10) };
    activeLoopInterval = setInterval(() => { updateSnake(grid); }, 300); 
}

function updateSnake(grid) {
    let head = snakeTrail[snakeTrail.length - 1]; let newHead = { x: head.x + snakeDir.x, y: head.y + snakeDir.y };
    if (newHead.x < 0) newHead.x = 9; if (newHead.x > 9) newHead.x = 0; if (newHead.y < 0) newHead.y = 9; if (newHead.y > 9) newHead.y = 0;
    snakeTrail.push(newHead);
    if (newHead.x === snakeApple.x && newHead.y === snakeApple.y) {
        mgScore += 20; score += 2; document.getElementById('minigame-score').innerText = `🎯 ${mgScore}`; updateStatsDisplay(); playTone(600, 900, 'sine', 0.1);
        snakeApple = { x: Math.floor(Math.random() * 10), y: Math.floor(Math.random() * 10) };
    } else { snakeTrail.shift(); }
    grid.innerHTML = '';
    const appleDiv = document.createElement('div'); appleDiv.className = 'snake-cell'; appleDiv.innerText = '🍎'; appleDiv.style.gridColumnStart = snakeApple.x + 1; appleDiv.style.gridRowStart = snakeApple.y + 1; grid.appendChild(appleDiv);
    for (let i = 0; i < snakeTrail.length; i++) {
        const segment = document.createElement('div'); segment.className = 'snake-cell'; segment.innerText = (i === snakeTrail.length - 1) ? playerMascotEmoji : '🟢'; segment.style.gridColumnStart = snakeTrail[i].x + 1; segment.style.gridRowStart = snakeTrail[i].y + 1; grid.appendChild(segment);
    }
}

function endMiniGame() {
    isMinigameActive = false; clearInterval(minigameTimer); clearInterval(activeLoopInterval); document.onkeydown = null; 
    const area = document.getElementById('minigame-area'); if (area) { area.innerHTML = ''; area.ontouchmove = area.onmousemove = area.ontouchstart = area.ontouchend = null; }
    const overlay = document.getElementById('minigame-overlay'); if (overlay) overlay.style.display = 'none';
    triggerMascotSpeak(`You scored ${mgScore} points!`); setTimeout(generateQuestion, 2000);
}

function shakeBoard() { const board = document.getElementById('game-board'); if (!board) return; board.classList.remove('shake'); void board.offsetWidth; board.classList.add('shake'); }

function generateQuestion() {
    isWaiting = false; let op = currentMode === 'all' ? ['+', '-', 'x', '/', 'place'][Math.floor(Math.random() * 5)] : currentMode;
    let options = []; const activeSetting = modeSettings[op === 'place' ? 'place' : op]; const buttonColor = activeSetting.color; const buttonShadow = activeSetting.shadow;
    let baseMin = 1; let baseMax = 5 + (gameLevel * 5) + difficultyStep; 
    if (op === 'place') {
        let num = 0; let places = ['Ones', 'Tens'];
        if (gameLevel === 1) { num = Math.floor(Math.random() * 90) + 10; places = ['Tens', 'Ones']; } else if (gameLevel === 2) { num = Math.floor(Math.random() * 900) + 100; places = ['Hundreds', 'Tens', 'Ones']; } else { num = Math.floor(Math.random() * 9000) + 1000; places = ['Thousands', 'Hundreds', 'Tens', 'Ones']; }
        const numStr = num.toString(); const targetPlace = places[Math.floor(Math.random() * places.length)];
        if (targetPlace === 'Thousands') currentAnswer = parseInt(numStr[0]); else if (targetPlace === 'Hundreds') currentAnswer = numStr.length === 4 ? parseInt(numStr[1]) : parseInt(numStr[0]); else if (targetPlace === 'Tens') currentAnswer = numStr.length === 4 ? parseInt(numStr[2]) : (numStr.length === 3 ? parseInt(numStr[1]) : parseInt(numStr[0])); else if (targetPlace === 'Ones') currentAnswer = parseInt(numStr[numStr.length - 1]);
        const qDisplay = document.getElementById('question-display'); if (qDisplay) qDisplay.innerHTML = `<span style="font-size: 22px; color: #ff4081; font-weight:900;">Find the ${targetPlace} digit in:</span><br><span style="font-size: 58px; letter-spacing: 2px;">${num}</span>`;
        options = [currentAnswer]; while(options.length < 4) { let fakeAns = Math.floor(Math.random() * 10); if (!options.includes(fakeAns)) options.push(fakeAns); }
    } else {
        let a, b;
        if (op === '+') { a = Math.floor(Math.random() * baseMax) + baseMin; b = Math.floor(Math.random() * baseMax) + baseMin; currentAnswer = a + b; } else if (op === '-') { a = Math.floor(Math.random() * (baseMax * 1.5)) + 5; b = Math.floor(Math.random() * baseMax) + baseMin; if (a < b) { let temp = a; a = b; b = temp; } currentAnswer = a - b; } else if (op === 'x') { let multMax = Math.min(12, 3 + gameLevel + Math.floor(difficultyStep / 3)); a = Math.floor(Math.random() * multMax) + 1; b = Math.floor(Math.random() * multMax) + 1; currentAnswer = a * b; } else if (op === '/') { let divMax = Math.min(10, 2 + gameLevel + Math.floor(difficultyStep / 4)); b = Math.floor(Math.random() * divMax) + 1; currentAnswer = Math.floor(Math.random() * divMax) + 1; a = b * currentAnswer; }
        const qDisplay = document.getElementById('question-display'); if (qDisplay) qDisplay.innerHTML = `<span style="font-size: 60px;">${a} ${op} ${b}</span>`;
        options = [currentAnswer]; while(options.length < 4) { let variance = Math.max(5, Math.floor(currentAnswer * 0.4)); let fakeAns = currentAnswer + (Math.floor(Math.random() * (variance * 2)) - variance); if (fakeAns !== currentAnswer && fakeAns >= 0 && !options.includes(fakeAns)) options.push(fakeAns); }
    }
    options.sort(() => Math.random() - 0.5); const gameBtns = document.querySelectorAll('#options-container .option-btn');
    for(let i = 0; i < 4; i++) { if (gameBtns[i]) { gameBtns[i].innerText = options[i]; gameBtns[i].style.backgroundColor = buttonColor; gameBtns[i].style.boxShadow = `0 6px ${buttonShadow}`; } }
=======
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
>>>>>>> 6dadcf9751b7538408717b0d4b24e0bad005d836
}

function checkAnswer(selectedAns) {
    if (isWaiting) return; 
<<<<<<< HEAD
    try {
        const userAns = parseInt(selectedAns); if (isNaN(userAns)) return; isWaiting = true; 
        if (userAns === currentAnswer) {
            streak += 1; difficultyStep += 2; score += (10 * (streak >= 5 ? Math.min(3, 1 + Math.floor(streak / 5)) : 1));
            if (streak > 0 && streak % 3 === 0) { gameLevel++; triggerMascotSpeak(`Level up! Lvl ${gameLevel}! 🎉`); } else { triggerMascotFeedback(true); }
            updateStatsDisplay(); if (typeof confetti !== 'undefined') confetti({ particleCount: 50, spread: 60, origin: { y: 0.8 } }); 
            if (streak > 0 && streak % 10 === 0) { setTimeout(showSurprise, 1500); } else if (streak > 0 && streak % 3 === 0) { setTimeout(startMiniGame, 1800); } else { setTimeout(generateQuestion, 1800); }
        } else {
            streak = 0; difficultyStep = Math.max(0, difficultyStep - 3); if (gameLevel > 1) { gameLevel--; triggerMascotSpeak("Let's try a nicer one."); } else { triggerMascotFeedback(false); }
            updateStatsDisplay(); shakeBoard(); setTimeout(() => { isWaiting = false; generateQuestion(); }, 1800);
        }
    } catch (e) { console.error("Game engine error: ", e); isWaiting = false; }
=======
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
>>>>>>> 6dadcf9751b7538408717b0d4b24e0bad005d836
}