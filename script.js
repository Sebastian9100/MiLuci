/**
 * Luci's 15th Birthday Digital Gift - Major Expansion
 * Main Application Script
 */

// =========================================
// Data & Content
// =========================================
const lettersContent = [
    { title: "Para mi niña bonita", body: "Hola mi Luci, quería darte algo diferente hoy. Eres súper especial y te mereces puras cosas bonitas. ¡Sigue explorando!" },
    { title: "Un pequeño recordatorio", body: "A veces se nos olvida lo increíbles que somos, así que te lo digo yo: eres brillante, inteligente y tienes un corazón gigante. 🎀" },
    { title: "Para tus sueños", body: "Que todos tus deseos de hoy se cumplan. No dejes de soñar en grande, porque tienes todo para lograr lo que te propongas." },
    { title: "Un abrazo virtual", body: "Aquí tienes un abracito virtual muy apretado. Para que sepas que siempre tienes a alguien de tu lado apoyándote en todo." },
    { title: "Tu sonrisa", body: "Tienes la sonrisa más linda del mundo. Prométeme que la usarás mucho este año. ¡Es tu superpoder! ✨" },
    { title: "Eres pura luz", body: "Donde quiera que vas, dejas un poquito de tu brillo. Nunca dejes que nada apague esa luz tan bonita que tienes por dentro. 🌟" },
    { title: "Nuevas aventuras", body: "Esta nueva etapa viene llena de retos padrísimos y cosas nuevas por aprender. Estoy seguro de que vas a lograr cosas increíbles." },
    { title: "Tu música", body: "La vida es como tu canción favorita, a veces va rápido, a veces lento, pero lo importante es disfrutar cada nota. ¡Sigue bailando a tu propio ritmo! 🎶" },
    { title: "Un regalo extra", body: "Ojalá pudiera darte un montón de regalos, pero espero que este detalle hecho con tanto cariño te haga saber lo importante que eres para mí. 🎁" },
    { title: "Para terminar", body: "Felices 15, mi Luci. Disfruta tu día al máximo, come mucho pastel y recuerda que te quiero muchísimo. ❤️" },
    { title: "Magia", body: "No necesitas varita mágica, tú misma eres pura magia. Nunca pierdas esa chispa. ✨" },
    { title: "Crecer", body: "Crecer a veces da miedo, pero te prometo que lo estás haciendo increíble. Estoy súper orgulloso de ti. 🌱" },
    { title: "Libertad", body: "Vuela tan alto como quieras, persigue todo lo que te hace feliz. Yo siempre estaré aquí aplaudiéndote desde abajo. 🕊️" },
    { title: "Colores", body: "Pintas mi mundo de colores todos los días. Tienes una forma preciosa de ver la vida. ¡Gracias por ser tú! 🌈" },
    { title: "Reina", body: "Hoy y siempre eres la reina de la casa (y de nuestros corazones). ¡A disfrutar tu corona hoy! 👑" },
    { title: "Nuevos caminos", body: "No temas equivocarte, cada pequeño error es solo un paso más hacia tu éxito. Tú puedes con todo. 🌟" },
    { title: "Valentía", body: "Eres más valiente de lo que crees y más fuerte de lo que pareces. Nunca lo dudes. 💪" },
    { title: "Sonrisas infinitas", body: "Que este año te regale tantos momentos felices como estrellas hay en el cielo. ✨" },
    { title: "Un deseo", body: "Cierra los ojos, pide un deseo con mucha fuerza, y confía en que se hará realidad. 🌠" },
    { title: "Siempre aquí", body: "No importa cuánto crezcas o a dónde vayas, siempre tendrás un lugar seguro aquí conmigo. ❤️" }
];

// =========================================
// State & DOM Elements
// =========================================
const state = {
    currentScene: 'landing',
    sceneHistory: [],
    musicPlaying: false,
    
    // Game States
    gameHeartsActive: false,
    heartsScore: 0,
    
    memoryLevel: 1,
    memoryPairs: 0,
    
    starsLevel: 1,
    starsScore: 0
};

// Audio
const bgMusic = document.getElementById('bg-music');
const musicToggle = document.getElementById('music-toggle');
const backBtn = document.getElementById('back-btn');

// Sound Manager (Web Audio API)
const SoundManager = {
    ctx: null,
    init() {
        if (!this.ctx) {
            this.ctx = new (window.AudioContext || window.webkitAudioContext)();
        }
    },
    playTone(freq, type, duration, vol) {
        if (!this.ctx || !state.musicPlaying) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
        
        gain.gain.setValueAtTime(vol, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + duration);
        
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start();
        osc.stop(this.ctx.currentTime + duration);
    },
    playPop() {
        this.playTone(600, 'sine', 0.15, 0.2);
    },
    playError() {
        this.playTone(150, 'sawtooth', 0.3, 0.2);
    },
    playWin() {
        if (!this.ctx || !state.musicPlaying) return;
        const notes = [400, 500, 600, 800];
        notes.forEach((f, i) => {
            setTimeout(() => this.playTone(f, 'sine', 0.2, 0.2), i * 100);
        });
    },
    playClick() {
        this.playTone(800, 'triangle', 0.05, 0.1);
    }
};

// Scenes
const allScenes = {
    'landing': document.getElementById('scene-landing'),
    'main': document.getElementById('scene-main'),
    'game-hearts': document.getElementById('scene-game-hearts'),
    'game-over': document.getElementById('scene-game-over'),
    'game-draw': document.getElementById('scene-game-draw'),
    'game-memory': document.getElementById('scene-game-memory'),
    'game-stars': document.getElementById('scene-game-stars'),
    'game-snake': document.getElementById('scene-game-snake'),
    'game-animal': document.getElementById('scene-game-animal'),
    'ending': document.getElementById('scene-ending')
};

// UI Elements
const enterBtn = document.getElementById('enter-btn');
const restartBtn = document.getElementById('restart-btn');
const retryHeartsBtn = document.getElementById('retry-hearts-btn');
const typingText = document.getElementById('typing-text');
const envelopes = document.querySelectorAll('.envelope');
const centralDecor = document.getElementById('central-decor');

// Overlay Elements
const letterOverlay = document.getElementById('letter-overlay');
const closeLetterBtn = document.getElementById('close-letter');
const letterTitle = document.getElementById('letter-title');
const letterBody = document.getElementById('letter-body');

// =========================================
// Initialization
// =========================================
document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    startLandingSequence();
    setupEventListeners();
});

// =========================================
// Event Listeners
// =========================================
function setupEventListeners() {
    musicToggle.addEventListener('click', toggleMusic);
    backBtn.addEventListener('click', () => { SoundManager.playClick(); goBack(); });

    enterBtn.addEventListener('click', () => {
        SoundManager.init();
        SoundManager.playClick();
        navigateTo('main');
        if (!state.musicPlaying) toggleMusic();
    });

    restartBtn.addEventListener('click', () => {
        SoundManager.playClick();
        navigateTo('main');
    });

    envelopes.forEach(env => {
        env.addEventListener('click', () => {
            SoundManager.playClick();
            const index = env.getAttribute('data-letter');
            openLetter(index);
        });
    });

    closeLetterBtn.addEventListener('click', () => {
        SoundManager.playClick();
        closeLetter();
    });
    letterOverlay.addEventListener('click', (e) => {
        if (e.target === letterOverlay) {
            SoundManager.playClick();
            closeLetter();
        }
    });

    centralDecor.addEventListener('click', () => {
        SoundManager.playWin();
        navigateTo('ending');
        setTimeout(() => {
            gsap.fromTo('.ending-content .fade-in-up', 
                { y: 50, opacity: 0 },
                { y: 0, opacity: 1, duration: 1.5, stagger: 0.3, ease: 'power2.out' }
            );
        }, 1000);
    });

    // Minigames
    document.getElementById('btn-game-hearts').addEventListener('click', () => { SoundManager.playClick(); navigateTo('game-hearts'); startHeartsGame(); });
    document.getElementById('btn-game-draw').addEventListener('click', () => { SoundManager.playClick(); navigateTo('game-draw'); initDrawGame(); });
    document.getElementById('btn-game-memory').addEventListener('click', () => { SoundManager.playClick(); navigateTo('game-memory'); initMemoryGame(1); });
    document.getElementById('btn-game-stars').addEventListener('click', () => { SoundManager.playClick(); navigateTo('game-stars'); initStarsGame(1); });
    document.getElementById('btn-game-snake').addEventListener('click', () => { SoundManager.playClick(); navigateTo('game-snake'); initSnakeGame(); });
    document.getElementById('btn-game-animal').addEventListener('click', () => { SoundManager.playClick(); navigateTo('game-animal'); initAnimalGame(); });

    // In-game controls
    document.getElementById('snake-exit-btn').addEventListener('click', () => { SoundManager.playClick(); goBack(); });
    document.getElementById('snake-retry-btn').addEventListener('click', () => { SoundManager.playClick(); initSnakeGame(); });
    document.getElementById('animal-exit-btn').addEventListener('click', () => { SoundManager.playClick(); goBack(); });
    document.getElementById('animal-retry-btn').addEventListener('click', () => { SoundManager.playClick(); initAnimalGame(); });
    document.getElementById('snake-start-btn').addEventListener('click', () => { SoundManager.playClick(); startSnakeGameEngine(); });

    // Retry Buttons
    retryHeartsBtn.addEventListener('click', () => {
        SoundManager.playClick();
        state.sceneHistory.pop(); // Remove 'game-over' from history so back works correctly
        navigateTo('game-hearts');
        startHeartsGame();
    });
}

function toggleMusic() {
    SoundManager.init();
    if (state.musicPlaying) {
        bgMusic.pause();
        state.musicPlaying = false;
        musicToggle.classList.add('muted');
        musicToggle.innerHTML = '<i class="fas fa-volume-mute"></i>';
    } else {
        bgMusic.play().then(() => {
            state.musicPlaying = true;
            musicToggle.classList.remove('muted');
            musicToggle.innerHTML = '<i class="fas fa-music"></i>';
        }).catch(err => {
            console.log("Audio autoplay blocked:", err);
            alert("No se pudo cargar la música. Asegúrate de tener conexión a internet o revisa si tu navegador la está bloqueando.");
            state.musicPlaying = false;
            musicToggle.classList.add('muted');
            musicToggle.innerHTML = '<i class="fas fa-volume-mute"></i>';
        });
    }
}

// =========================================
// Scene Management (Navigation)
// =========================================
function navigateTo(newSceneName) {
    const currentObj = allScenes[state.currentScene];
    const newObj = allScenes[newSceneName];
    
    if (newSceneName !== 'landing') {
        state.sceneHistory.push(state.currentScene);
    }
    updateBackButton(newSceneName);

    transitionScene(currentObj, newObj, () => {
        state.currentScene = newSceneName;
    });
}

function goBack() {
    if (state.sceneHistory.length === 0) return;
    
    const previousSceneName = state.sceneHistory.pop();
    const currentObj = allScenes[state.currentScene];
    
    // Prevent going back to Game Over
    let targetSceneName = previousSceneName;
    if (targetSceneName === 'game-over') {
        targetSceneName = state.sceneHistory.pop();
    }
    
    const prevObj = allScenes[targetSceneName];

    // Cleanups
    if (state.currentScene === 'game-hearts') stopHeartsGame();
    if (state.currentScene === 'game-memory') stopMemoryGame();
    if (state.currentScene === 'game-stars') stopStarsGame();
    if (state.currentScene === 'game-snake') stopSnakeGame();
    if (state.currentScene === 'game-animal') stopAnimalGame();
    
    updateBackButton(targetSceneName);

    transitionScene(currentObj, prevObj, () => {
        state.currentScene = targetSceneName;
    });
}

function updateBackButton(sceneName) {
    if (['landing', 'main', 'ending', 'game-over'].includes(sceneName)) {
        backBtn.classList.remove('visible');
    } else {
        backBtn.classList.add('visible');
    }
}

function transitionScene(oldScene, newScene, onComplete) {
    gsap.to(oldScene, {
        opacity: 0,
        duration: 0.5,
        onComplete: () => {
            oldScene.classList.remove('active');
            oldScene.classList.add('hidden');
            
            newScene.classList.remove('hidden');
            setTimeout(() => {
                newScene.classList.add('active');
                gsap.fromTo(newScene, { opacity: 0 }, { opacity: 1, duration: 0.5, onComplete: onComplete });
            }, 50);
        }
    });
}

function startLandingSequence() {
    gsap.registerPlugin(TextPlugin);
    gsap.from('.landing-content h1', { opacity: 0, y: -30, duration: 2, ease: 'power3.out' });

    const message = "He preparado un espacio súper tierno y lleno de sorpresas solo para ti...";
    gsap.to(typingText, {
        duration: 3,
        text: message,
        ease: "none",
        delay: 1.5,
        onComplete: () => {
            enterBtn.classList.remove('hidden');
            gsap.from(enterBtn, { opacity: 0, y: 20, duration: 1, ease: 'power2.out' });
        }
    });
}

function openLetter(index) {
    const data = lettersContent[index];
    letterTitle.innerText = data.title;
    letterBody.innerText = data.body;
    letterOverlay.classList.remove('hidden');
    setTimeout(() => { letterOverlay.classList.add('active'); }, 10);
}

function closeLetter() {
    letterOverlay.classList.remove('active');
    setTimeout(() => { letterOverlay.classList.add('hidden'); }, 500);
}

// =========================================
// Particle System
// =========================================
function initParticles() {
    const canvas = document.getElementById('particle-canvas');
    const ctx = canvas.getContext('2d');
    let width, height;
    let particles = [];

    function resize() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resize);
    resize();

    class Particle {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.size = Math.random() * 3 + 1;
            this.speedX = Math.random() * 0.5 - 0.25;
            this.speedY = Math.random() * -0.5 - 0.2; 
            this.opacity = Math.random() * 0.5 + 0.2;
            this.pulse = Math.random() * 0.02;
            this.pulseDir = 1;
        }
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            this.opacity += this.pulse * this.pulseDir;
            if (this.opacity >= 0.8 || this.opacity <= 0.1) this.pulseDir *= -1;
            if (this.y < -10) this.y = height + 10;
            if (this.x < -10) this.x = width + 10;
            if (this.x > width + 10) this.x = -10;
        }
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`;
            ctx.fill();
        }
    }
    for (let i = 0; i < 60; i++) particles.push(new Particle());

    function animate() {
        ctx.clearRect(0, 0, width, height);
        particles.forEach(p => { p.update(); p.draw(); });
        requestAnimationFrame(animate);
    }
    animate();
}

// =========================================
// Minigame 1: Catch Hearts
// =========================================
let heartInterval;
function startHeartsGame() {
    state.gameHeartsActive = true;
    state.heartsScore = 0;
    document.getElementById('hearts-score').innerText = state.heartsScore;
    document.getElementById('game-hearts-container').innerHTML = '';

    const icons = ['fa-heart', 'fa-ribbon', 'fa-star', 'fa-gift', 'fa-camera-retro'];
    
    function spawnHeart() {
        if(!state.gameHeartsActive) return;

        const container = document.getElementById('game-hearts-container');
        const el = document.createElement('i');
        const randomIcon = icons[Math.floor(Math.random() * icons.length)];
        
        el.className = `fas ${randomIcon} game-target`;
        el.style.left = Math.random() * 90 + '%';
        el.style.top = '-50px';
        
        container.appendChild(el);

        gsap.to(el, {
            y: window.innerHeight + 100,
            duration: Math.random() * 3 + 3,
            ease: 'linear',
            onComplete: () => { if(el.parentNode) el.remove(); }
        });

        let clicked = false;
        el.addEventListener('click', (e) => {
            if(!state.gameHeartsActive || clicked) return;
            clicked = true;
            
            if (randomIcon === 'fa-heart') {
                SoundManager.playPop();
                state.heartsScore++;
                document.getElementById('hearts-score').innerText = state.heartsScore;
                
                gsap.to(el, {
                    scale: 2, opacity: 0, duration: 0.3, 
                    onComplete: () => { if(el.parentNode) el.remove(); }
                });

                if(state.heartsScore >= 10) {
                    winHeartsGame();
                }
            } else {
                SoundManager.playError();
                state.heartsScore--;
                document.getElementById('hearts-score').innerText = state.heartsScore;
                
                const minusOne = document.createElement('span');
                minusOne.innerText = '-1';
                minusOne.className = 'minus-one-anim title-font';
                minusOne.style.left = (e.clientX || window.innerWidth/2) + 'px';
                minusOne.style.top = (e.clientY || window.innerHeight/2) + 'px';
                document.body.appendChild(minusOne);
                
                gsap.to(minusOne, {
                    y: -50, opacity: 0, duration: 1, ease: 'power2.out',
                    onComplete: () => minusOne.remove()
                });

                gsap.to(el, {
                    scale: 0, opacity: 0, duration: 0.3, 
                    onComplete: () => { if(el.parentNode) el.remove(); }
                });

                if(state.heartsScore <= -5) {
                    loseHeartsGame();
                }
            }
        });
    }
    heartInterval = setInterval(spawnHeart, 800);
}

function stopHeartsGame() {
    state.gameHeartsActive = false;
    clearInterval(heartInterval);
    document.getElementById('game-hearts-container').innerHTML = '';
}

function winHeartsGame() {
    stopHeartsGame();
    SoundManager.playWin();
    setTimeout(() => {
        letterTitle.innerText = "¡Ganaste!";
        letterBody.innerText = "¡Eres increíble atrapando corazones! 💖 Tu premio es... mi cariño incondicional. ¡Felicidades!";
        letterOverlay.classList.remove('hidden');
        setTimeout(() => letterOverlay.classList.add('active'), 10);
    }, 500);
}

function loseHeartsGame() {
    stopHeartsGame();
    setTimeout(() => {
        navigateTo('game-over');
    }, 500);
}

// =========================================
// Minigame 2: Draw Stars
// =========================================
let drawInitialized = false;
let currentDrawColor = '#ff69b4';
let isEraserMode = false;

function initDrawGame() {
    if(drawInitialized) return;
    drawInitialized = true;

    const canvas = document.getElementById('draw-canvas');
    const ctx = canvas.getContext('2d');
    
    function resizeDrawCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resizeDrawCanvas);
    resizeDrawCanvas();

    // Tools
    const colorBtns = document.querySelectorAll('.color-btn');
    const eraserBtn = document.getElementById('eraser-btn');
    const clearBtn = document.getElementById('clear-btn');

    colorBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            SoundManager.playClick();
            isEraserMode = false;
            currentDrawColor = btn.getAttribute('data-color');
            colorBtns.forEach(b => b.classList.remove('selected'));
            eraserBtn.classList.remove('selected');
            btn.classList.add('selected');
            ctx.globalCompositeOperation = 'source-over';
        });
    });

    eraserBtn.addEventListener('click', () => {
        SoundManager.playClick();
        isEraserMode = true;
        colorBtns.forEach(b => b.classList.remove('selected'));
        eraserBtn.classList.add('selected');
        ctx.globalCompositeOperation = 'destination-out';
    });

    clearBtn.addEventListener('click', () => {
        SoundManager.playClick();
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    });

    // Default select first color
    colorBtns[0].click();

    let isDrawing = false;

    function drawShape(x, y) {
        if (isEraserMode) {
            ctx.beginPath();
            ctx.arc(x, y, 20, 0, Math.PI * 2);
            ctx.fill();
            return;
        }

        ctx.save();
        ctx.beginPath();
        ctx.translate(x, y);
        ctx.scale(Math.random() * 0.5 + 0.5, Math.random() * 0.5 + 0.5);
        
        for (let i = 0; i < 5; i++) {
            ctx.lineTo(0, 15);
            ctx.translate(0, 15);
            ctx.rotate((Math.PI * 2) / 10);
            ctx.lineTo(0, -15);
            ctx.translate(0, -15);
            ctx.rotate(-((Math.PI * 6) / 10));
        }
        ctx.closePath();
        ctx.fillStyle = currentDrawColor;
        ctx.shadowBlur = 10;
        ctx.shadowColor = currentDrawColor;
        ctx.fill();
        ctx.restore();
    }

    const startDraw = (e) => {
        isDrawing = true;
        const x = e.touches ? e.touches[0].clientX : e.clientX;
        const y = e.touches ? e.touches[0].clientY : e.clientY;
        drawShape(x, y);
    };

    const moveDraw = (e) => {
        if (!isDrawing) return;
        const x = e.touches ? e.touches[0].clientX : e.clientX;
        const y = e.touches ? e.touches[0].clientY : e.clientY;
        if(isEraserMode || Math.random() > 0.5) { 
            drawShape(x, y);
        }
    };

    const stopDraw = () => { isDrawing = false; };

    canvas.addEventListener('mousedown', startDraw);
    canvas.addEventListener('mousemove', moveDraw);
    canvas.addEventListener('mouseup', stopDraw);
    canvas.addEventListener('touchstart', startDraw);
    canvas.addEventListener('touchmove', moveDraw);
    canvas.addEventListener('touchend', stopDraw);
}

// =========================================
// Minigame 3: Memory Game
// =========================================
let memoryGameActive = false;
let flippedCards = [];
let matchedPairs = 0;

function initMemoryGame(level) {
    state.memoryLevel = level;
    document.getElementById('memory-level-ui').innerText = level;
    memoryGameActive = true;
    flippedCards = [];
    matchedPairs = 0;
    
    const container = document.getElementById('memory-grid');
    container.innerHTML = '';

    const allIcons = ['fa-heart', 'fa-star', 'fa-gift', 'fa-ribbon', 'fa-camera-retro', 'fa-envelope', 'fa-sun', 'fa-moon', 'fa-music', 'fa-crown'];
    let pairsCount = 6;
    let cols = 4;
    if (level === 2) { pairsCount = 8; cols = 4; }
    if (level === 3) { pairsCount = 10; cols = 5; }

    container.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;

    const selectedIcons = allIcons.slice(0, pairsCount);
    const deck = [...selectedIcons, ...selectedIcons].sort(() => Math.random() - 0.5);

    deck.forEach(icon => {
        const card = document.createElement('div');
        card.className = 'memory-card';
        card.dataset.icon = icon;
        
        card.innerHTML = `
            <div class="memory-card-inner">
                <div class="memory-card-front"><i class="fas fa-question"></i></div>
                <div class="memory-card-back"><i class="fas ${icon}"></i></div>
            </div>
        `;
        
        card.addEventListener('click', () => flipCard(card));
        container.appendChild(card);
    });
}

function flipCard(card) {
    if (!memoryGameActive || flippedCards.length >= 2 || card.classList.contains('flipped') || card.classList.contains('matched')) return;
    
    SoundManager.playClick();
    card.classList.add('flipped');
    flippedCards.push(card);

    if (flippedCards.length === 2) {
        checkMatch();
    }
}

function checkMatch() {
    const [card1, card2] = flippedCards;
    if (card1.dataset.icon === card2.dataset.icon) {
        SoundManager.playPop();
        card1.classList.add('matched');
        card2.classList.add('matched');
        matchedPairs++;
        flippedCards = [];
        
        // Win condition
        let targetPairs = 6;
        if (state.memoryLevel === 2) targetPairs = 8;
        if (state.memoryLevel === 3) targetPairs = 10;

        if (matchedPairs === targetPairs) {
            if (state.memoryLevel < 3) {
                setTimeout(() => { SoundManager.playWin(); initMemoryGame(state.memoryLevel + 1); }, 1000);
            } else {
                winMemoryGame();
            }
        }
    } else {
        SoundManager.playError();
        setTimeout(() => {
            card1.classList.remove('flipped');
            card2.classList.remove('flipped');
            flippedCards = [];
        }, 1000);
    }
}

function stopMemoryGame() {
    memoryGameActive = false;
}

function winMemoryGame() {
    stopMemoryGame();
    SoundManager.playWin();
    setTimeout(() => {
        letterTitle.innerText = "¡Excelente memoria!";
        letterBody.innerText = "¡Superaste todos los niveles y encontraste todas las parejas! Tienes una mente brillante. 🌟";
        letterOverlay.classList.remove('hidden');
        setTimeout(() => letterOverlay.classList.add('active'), 10);
    }, 600);
}

// =========================================
// Minigame 4: Shooting Star
// =========================================
let starTimeout;
let starsGameActive = false;
let starTimerInterval;
let starsTimeLeft = 60;

function initStarsGame(level) {
    state.starsLevel = level;
    starsGameActive = true;
    state.starsScore = 0;
    
    document.getElementById('stars-level-ui').innerText = level;
    document.getElementById('stars-score').innerText = state.starsScore;
    
    let target = 5;
    if(level === 2) target = 10;
    if(level === 3) target = 15;
    document.getElementById('stars-target').innerText = target;

    const timerContainer = document.getElementById('stars-timer-container');
    if (level === 3) {
        starsTimeLeft = 60;
        document.getElementById('stars-timer').innerText = starsTimeLeft;
        timerContainer.classList.remove('hidden');
        starTimerInterval = setInterval(() => {
            starsTimeLeft--;
            document.getElementById('stars-timer').innerText = starsTimeLeft;
            if (starsTimeLeft <= 0) {
                loseStarsGame();
            }
        }, 1000);
    } else {
        timerContainer.classList.add('hidden');
    }

    const container = document.getElementById('game-stars-container');
    container.innerHTML = '';
    spawnShootingStar();
}

function spawnShootingStar() {
    if(!starsGameActive) return;

    const container = document.getElementById('game-stars-container');
    container.innerHTML = '';

    const isFake = (state.starsLevel >= 2) && (Math.random() > 0.6); // 40% chance of fake
    const el = document.createElement('i');
    
    if (isFake) {
        const fakeIcons = ['fa-moon', 'fa-cloud', 'fa-snowflake'];
        el.className = `fas ${fakeIcons[Math.floor(Math.random() * fakeIcons.length)]} shooting-star`;
        el.style.color = '#fff';
    } else {
        el.className = 'fas fa-star shooting-star';
        el.style.color = '#ffaa00';
    }
    
    const x = Math.random() * 70 + 15;
    const y = Math.random() * 70 + 15;
    el.style.left = x + '%';
    el.style.top = y + '%';
    
    container.appendChild(el);

    gsap.fromTo(el, { scale: 0, opacity: 0 }, { scale: 1.5, opacity: 1, duration: 0.3, ease: "back.out(1.7)" });

    let clicked = false;
    el.addEventListener('click', (e) => {
        if(!starsGameActive || clicked) return;
        clicked = true;
        
        if (isFake) {
            SoundManager.playError();
            state.starsScore--;
            document.getElementById('stars-score').innerText = state.starsScore;
            
            const minusOne = document.createElement('span');
            minusOne.innerText = '-1';
            minusOne.className = 'minus-one-anim title-font';
            minusOne.style.left = (e.clientX || 0) + 'px';
            minusOne.style.top = (e.clientY || 0) + 'px';
            document.body.appendChild(minusOne);
            gsap.to(minusOne, { y: -50, opacity: 0, duration: 1, onComplete: () => minusOne.remove() });

            gsap.to(el, { scale: 0, opacity: 0, duration: 0.2, onComplete: () => { if(el.parentNode) el.remove(); }});

            if (state.starsScore <= -5) {
                loseStarsGame();
            }
        } else {
            SoundManager.playPop();
            state.starsScore++;
            document.getElementById('stars-score').innerText = state.starsScore;
            
            gsap.to(el, {
                scale: 3, opacity: 0, duration: 0.2, 
                onComplete: () => { 
                    if(el.parentNode) el.remove(); 
                    let target = state.starsLevel === 1 ? 5 : (state.starsLevel === 2 ? 10 : 15);
                    if (state.starsScore >= target) {
                        if (state.starsLevel < 3) {
                            SoundManager.playWin();
                            setTimeout(() => { initStarsGame(state.starsLevel + 1); }, 1000);
                        } else {
                            winStarsGame();
                        }
                    }
                }
            });
        }
    });

    const displayTime = Math.max(500, 1500 - (state.starsScore * 100));

    starTimeout = setTimeout(() => {
        if(!clicked && starsGameActive && el.parentNode) {
            gsap.to(el, { scale: 0, opacity: 0, duration: 0.3, onComplete: () => { if(el.parentNode) el.remove(); } });
        }
        if (starsGameActive) {
            setTimeout(spawnShootingStar, Math.random() * 800 + 400);
        }
    }, displayTime);
}

function stopStarsGame() {
    starsGameActive = false;
    clearTimeout(starTimeout);
    clearInterval(starTimerInterval);
}

function loseStarsGame() {
    stopStarsGame();
    SoundManager.playError();
    setTimeout(() => {
        // Reiniciar nivel actual
        initStarsGame(state.starsLevel);
    }, 1000);
}

function winStarsGame() {
    stopStarsGame();
    SoundManager.playWin();
    setTimeout(() => {
        letterTitle.innerText = "¡Qué reflejos!";
        letterBody.innerText = "¡Superaste todos los niveles y la prueba de tiempo! Eres rapidísima. Pide un deseo enorme. ✨";
        letterOverlay.classList.remove('hidden');
        setTimeout(() => letterOverlay.classList.add('active'), 10);
    }, 500);
}

// =========================================
// Minigame 5: Snake Game
// =========================================
let snakeGameActive = false;
let snakeTimer;
let snake = [];
let food = {};
let dx = 10;
let dy = 0;
let snakeScore = 0;
let nextDx = 10;
let nextDy = 0;

function initSnakeGame() {
    stopSnakeGame();
    document.getElementById('snake-intro').classList.remove('hidden');
    const canvas = document.getElementById('snake-canvas');
    const ctx = canvas.getContext('2d');
    clearCanvas(ctx);
    snakeScore = 0;
    document.getElementById('snake-score').innerText = snakeScore;
}

function startSnakeGameEngine() {
    document.getElementById('snake-intro').classList.add('hidden');
    snakeGameActive = true;
    const canvas = document.getElementById('snake-canvas');
    const ctx = canvas.getContext('2d');
    
    snake = [ {x: 150, y: 150}, {x: 140, y: 150}, {x: 130, y: 150} ];
    dx = 10;
    dy = 0;
    nextDx = 10;
    nextDy = 0;
    snakeScore = 0;
    document.getElementById('snake-score').innerText = snakeScore;
    
    spawnFood();
    
    document.addEventListener('keydown', changeDirection);
    
    // DPAD
    document.getElementById('dpad-up').onclick = () => setDirection(0, -10);
    document.getElementById('dpad-down').onclick = () => setDirection(0, 10);
    document.getElementById('dpad-left').onclick = () => setDirection(-10, 0);
    document.getElementById('dpad-right').onclick = () => setDirection(10, 0);

    clearInterval(snakeTimer);
    snakeTimer = setInterval(() => {
        if(!snakeGameActive) return;
        dx = nextDx;
        dy = nextDy;
        clearCanvas(ctx);
        drawFood(ctx);
        advanceSnake();
        drawSnake(ctx);
        if(hasGameEnded()) {
            loseSnakeGame();
        }
    }, 100);
}

function stopSnakeGame() {
    snakeGameActive = false;
    clearInterval(snakeTimer);
    document.removeEventListener('keydown', changeDirection);
}

function clearCanvas(ctx) {
    ctx.fillStyle = "rgba(255, 255, 255, 0.5)";
    ctx.strokeStyle = "pink";
    ctx.fillRect(0, 0, 300, 300);
    ctx.strokeRect(0, 0, 300, 300);
}

function drawSnake(ctx) {
    snake.forEach(part => {
        ctx.fillStyle = '#ff69b4';
        ctx.strokeStyle = '#fff';
        ctx.fillRect(part.x, part.y, 10, 10);
        ctx.strokeRect(part.x, part.y, 10, 10);
    });
}

function advanceSnake() {
    const head = {x: snake[0].x + dx, y: snake[0].y + dy};
    snake.unshift(head);
    
    const didEatFood = snake[0].x === food.x && snake[0].y === food.y;
    if (didEatFood) {
        SoundManager.playPop();
        snakeScore += 10;
        document.getElementById('snake-score').innerText = snakeScore;
        spawnFood();
    } else {
        snake.pop();
    }
}

function spawnFood() {
    food.x = Math.round((Math.random() * 290) / 10) * 10;
    food.y = Math.round((Math.random() * 290) / 10) * 10;
    snake.forEach(part => {
        const has_eaten = part.x === food.x && part.y === food.y;
        if (has_eaten) spawnFood();
    });
}

function drawFood(ctx) {
    ctx.fillStyle = 'red';
    ctx.strokeStyle = 'darkred';
    ctx.fillRect(food.x, food.y, 10, 10);
    ctx.strokeRect(food.x, food.y, 10, 10);
}

function changeDirection(event) {
    const LEFT_KEY = 37, RIGHT_KEY = 39, UP_KEY = 38, DOWN_KEY = 40;
    const keyPressed = event.keyCode;
    const goingUp = dy === -10;
    const goingDown = dy === 10;
    const goingRight = dx === 10;
    const goingLeft = dx === -10;

    if (keyPressed === LEFT_KEY && !goingRight) { setDirection(-10, 0); }
    if (keyPressed === UP_KEY && !goingDown) { setDirection(0, -10); }
    if (keyPressed === RIGHT_KEY && !goingLeft) { setDirection(10, 0); }
    if (keyPressed === DOWN_KEY && !goingUp) { setDirection(0, 10); }
}

function setDirection(newDx, newDy) {
    if (newDx === -dx || newDy === -dy) return; // Prevent reversing
    nextDx = newDx;
    nextDy = newDy;
}

function hasGameEnded() {
    for (let i = 4; i < snake.length; i++) {
        if (snake[i].x === snake[0].x && snake[i].y === snake[0].y) return true;
    }
    const hitLeftWall = snake[0].x < 0;
    const hitRightWall = snake[0].x >= 300;
    const hitToptWall = snake[0].y < 0;
    const hitBottomWall = snake[0].y >= 300;
    return hitLeftWall || hitRightWall || hitToptWall || hitBottomWall;
}

function loseSnakeGame() {
    SoundManager.playError();
    stopSnakeGame();
    setTimeout(() => {
        letterTitle.innerText = "¡Buen intento!";
        letterBody.innerText = `Llegaste a ${snakeScore} puntos. ¡La próxima vez harás una serpiente gigante! Usa el botón de arriba para intentar de nuevo. 🐍`;
        letterOverlay.classList.remove('hidden');
        setTimeout(() => letterOverlay.classList.add('active'), 10);
    }, 500);
}


// =========================================
// Minigame 6: Animal Rescue
// =========================================
let animalGameActive = false;
let animalAttempts = 10;
let animalsFound = 0;
let animalGrid = []; // 5x5 logical grid

function initAnimalGame() {
    animalGameActive = true;
    animalAttempts = 10;
    animalsFound = 0;
    document.getElementById('animal-attempts').innerText = animalAttempts;
    document.getElementById('animal-found').innerText = animalsFound;
    
    const container = document.getElementById('animal-grid');
    container.innerHTML = '';
    
    const shapesContainer = document.getElementById('animal-shapes-container');
    if(shapesContainer) shapesContainer.innerHTML = '';
    
    // Create 5x5 grid
    animalGrid = Array(5).fill(0).map(() => Array(5).fill(null));
    
    // Place 2 animals
    const shape1 = placeAnimal(1);
    const shape2 = placeAnimal(2);
    
    if(shapesContainer) {
        renderShapePreview(1, shape1, shapesContainer);
        renderShapePreview(2, shape2, shapesContainer);
    }

    for (let row = 0; row < 5; row++) {
        for (let col = 0; col < 5; col++) {
            const cell = document.createElement('div');
            cell.className = 'animal-cell';
            cell.dataset.r = row;
            cell.dataset.c = col;
            
            cell.addEventListener('click', () => handleAnimalClick(cell, row, col));
            container.appendChild(cell);
        }
    }
}

function stopAnimalGame() {
    animalGameActive = false;
}

function renderShapePreview(id, shapeCoords, container) {
    const miniShape = document.createElement('div');
    miniShape.className = 'mini-shape';
    miniShape.id = `mini-shape-${id}`;
    
    let minR = 5, maxR = -1, minC = 5, maxC = -1;
    shapeCoords.forEach(([r, c]) => {
        if(r < minR) minR = r;
        if(r > maxR) maxR = r;
        if(c < minC) minC = c;
        if(c > maxC) maxC = c;
    });
    
    const height = maxR - minR + 1;
    const width = maxC - minC + 1;
    
    const offsetR = Math.floor((5 - height) / 2) - minR;
    const offsetC = Math.floor((5 - width) / 2) - minC;
    
    const normalizedCoords = shapeCoords.map(([r, c]) => [r + offsetR, c + offsetC]);
    
    for (let r = 0; r < 5; r++) {
        for (let c = 0; c < 5; c++) {
            const cell = document.createElement('div');
            cell.className = 'mini-cell';
            
            const isFilled = normalizedCoords.some(([nr, nc]) => nr === r && nc === c);
            if(isFilled) {
                cell.classList.add('filled');
            }
            miniShape.appendChild(cell);
        }
    }
    
    container.appendChild(miniShape);
}

function placeAnimal(animalId) {
    const shapes = [
        [[0,0], [1,1], [2,2]], // Diagonal 3
        [[0,0], [1,0], [2,0], [3,0]], // Vertical 4
        [[0,0], [0,1], [0,2], [0,3]], // Horizontal 4
        [[0,0], [1,0], [2,0], [2,1]], // L shape
        [[0,0], [0,1], [1,0], [1,1]]  // Square random
    ];
    
    let placed = false;
    let attempts = 0;
    let chosenShape = [];
    
    while (!placed && attempts < 100) {
        attempts++;
        chosenShape = shapes[Math.floor(Math.random() * shapes.length)];
        const rOffset = Math.floor(Math.random() * 5);
        const cOffset = Math.floor(Math.random() * 5);
        
        let canPlace = true;
        const coords = [];
        
        for (const [r, c] of chosenShape) {
            const newR = r + rOffset;
            const newC = c + cOffset;
            if (newR >= 5 || newC >= 5 || animalGrid[newR][newC] !== null) {
                canPlace = false;
                break;
            }
            coords.push([newR, newC]);
        }
        
        if (canPlace) {
            for (const [r, c] of coords) {
                animalGrid[r][c] = { id: animalId, hit: false };
            }
            placed = true;
        }
    }
    return chosenShape;
}

function handleAnimalClick(cell, r, c) {
    if (!animalGameActive || cell.classList.contains('hit') || cell.classList.contains('miss')) return;
    
    const target = animalGrid[r][c];
    
    if (target) {
        SoundManager.playPop();
        cell.classList.add('hit');
        cell.innerHTML = '<i class="fas fa-paw"></i>';
        target.hit = true;
        
        checkAnimalFound(target.id);
    } else {
        SoundManager.playError();
        cell.classList.add('miss');
        cell.innerHTML = '<i class="fas fa-times"></i>';
        animalAttempts--;
        
        // Powerup chance 15%
        if (Math.random() < 0.15) {
            SoundManager.playWin();
            animalAttempts++;
            const floatMsg = document.createElement('span');
            floatMsg.innerText = '+1 intento';
            floatMsg.className = 'minus-one-anim title-font';
            floatMsg.style.color = '#ffaa00';
            const rect = cell.getBoundingClientRect();
            floatMsg.style.left = rect.left + 'px';
            floatMsg.style.top = rect.top + 'px';
            document.body.appendChild(floatMsg);
            gsap.to(floatMsg, { y: -30, opacity: 0, duration: 1, onComplete: () => floatMsg.remove() });
        }
    }
    
    document.getElementById('animal-attempts').innerText = animalAttempts;
    
    if (animalAttempts <= 0 && animalsFound < 2) {
        loseAnimalGame();
    }
}

function checkAnimalFound(id) {
    let allHit = true;
    for (let r = 0; r < 5; r++) {
        for (let c = 0; c < 5; c++) {
            if (animalGrid[r][c] && animalGrid[r][c].id === id && !animalGrid[r][c].hit) {
                allHit = false;
            }
        }
    }
    
    if (allHit) {
        SoundManager.playWin();
        animalsFound++;
        document.getElementById('animal-found').innerText = animalsFound;
        
        const miniShape = document.getElementById(`mini-shape-${id}`);
        if(miniShape) miniShape.classList.add('found');
        
        if (animalsFound >= 2) {
            winAnimalGame();
        }
    }
}

function winAnimalGame() {
    animalGameActive = false;
    SoundManager.playWin();
    setTimeout(() => {
        letterTitle.innerText = "¡Rescate Exitoso!";
        letterBody.innerText = "¡Encontraste a todos los animalitos escondidos! Eres una verdadera heroína. 🐾❤️";
        letterOverlay.classList.remove('hidden');
        setTimeout(() => letterOverlay.classList.add('active'), 10);
    }, 600);
}

function loseAnimalGame() {
    animalGameActive = false;
    SoundManager.playError();
    setTimeout(() => {
        letterTitle.innerText = "¡Oh no!";
        letterBody.innerText = "Te quedaste sin intentos para encontrar a los animalitos. ¡Vuelve a intentarlo usando el botón de reintentar arriba! 🐱🐶";
        letterOverlay.classList.remove('hidden');
        setTimeout(() => letterOverlay.classList.add('active'), 10);
    }, 600);
}
