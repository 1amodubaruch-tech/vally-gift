const pupils = document.querySelectorAll('.pupil');
const mouthPath = document.getElementById('mouthPath');
const wrapper = document.getElementById('wrapper');
let cryingTimer = null;

// 1. Smooth Eye Tracking
document.addEventListener('mousemove', (e) => {
    pupils.forEach(pupil => {
        const rect = pupil.parentElement.getBoundingClientRect();
        const eyeX = rect.left + rect.width / 2;
        const eyeY = rect.top + rect.height / 2;
        
        const angle = Math.atan2(e.clientY - eyeY, e.clientX - eyeX);
        const distance = 30; 
        
        const moveX = Math.cos(angle) * distance;
        const moveY = Math.sin(angle) * distance;
        
        pupil.style.transform = `translate(${moveX}px, ${moveY}px)`;
    });
});

function spawnEmoji(emojiType) {
    const emoji = document.createElement('div');
    emoji.className = 'floating-emoji';
    emoji.innerText = emojiType;
    emoji.style.left = Math.random() * 100 + "vw";
    emoji.style.top = "90vh";
    emoji.style.fontSize = (Math.random() * 20 + 25) + "px";
    document.body.appendChild(emoji);
    setTimeout(() => emoji.remove(), 3000);
}

// Tear Spawning Logic
function createTear(eyeSocket) {
    const tear = document.createElement('div');
    tear.className = 'tear';
    tear.style.left = (Math.random() * 40 + 30) + '%'; 
    eyeSocket.appendChild(tear);
    setTimeout(() => tear.remove(), 1500);
}

// 2. Click Logic for NO
function handleNo() {
    if (cryingTimer) clearInterval(cryingTimer);

    mouthPath.setAttribute('d', 'M 50,110 Q 200,10 350,110'); // Frown
    wrapper.classList.add('sad-mode', 'shake');
    
    // Add red eye effect
    const eyeSockets = document.querySelectorAll('.eye-socket');
    eyeSockets.forEach(s => s.classList.add('sad-eyes'));

    document.body.style.background = "radial-gradient(circle, #000000 0%, #000000 100%)";
    
    // Sad emoji pool
    const sadPool = ['💔', '😭', '😢', '🥺', '🥀', '🌧️', '💧'];
    
    // Initial burst of sad emojis
    for(let i = 0; i < 5; i++) {
        spawnEmoji(sadPool[Math.floor(Math.random() * sadPool.length)]);
    }

    // Start crying effect and continuous emoji popping
    cryingTimer = setInterval(() => {
        eyeSockets.forEach(socket => createTear(socket));
        // Occasionally spawn a sad emoji while crying
        if(Math.random() > 0.7) {
            spawnEmoji(sadPool[Math.floor(Math.random() * sadPool.length)]);
        }
    }, 300);
}

// 3. Click Logic for YES
function handleYes() {
    if (cryingTimer) {
        clearInterval(cryingTimer);
        cryingTimer = null;
    }

    wrapper.classList.remove('sad-mode', 'shake');
    
    // Remove red eye effect
    const eyeSockets = document.querySelectorAll('.eye-socket');
    eyeSockets.forEach(s => s.classList.remove('sad-eyes'));

    mouthPath.setAttribute('d', 'M 50,40 Q 200,140 350,40'); // Smile
    document.body.style.background = "radial-gradient(circle, #fff0f3 0%, #ffccd5 100%)";
    
    // Heart explosion effect
    for(let i = 0; i < 15; i++) {
        setTimeout(() => spawnEmoji('💖'), i * 100);
    }

    // Direct transition to celebration page
    setTimeout(() => {
        wrapper.style.opacity = '0';
        wrapper.style.transform = 'scale(0.9)';
        
        // Immediate redirect
        window.location.href = "celebration.html";
    }, 4000); 
}

