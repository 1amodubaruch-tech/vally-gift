let isOpen = false;
let startX = 0;
const env = document.getElementById('envWrapper');

// --- MULTI-QUESTION DATA ---
let currentQuestion = 0;
const quizData = [
    {
        image: "images/1409559.jpg",
        answer: "Lee Min Ho"
    },
    {
        image: "images/jin ji.jpg", 
        answer: "Jun Ji-hyun"
    },
    {
        image: "images/cha-eun-woo.jpg", 
        answer: "Cha Eun Woo"
    },
    {
        image: "images/Son Ye-jin.jpg", 
        answer: "Son Ye-jin"
    },
    {
        image: "images/Gong Yoo.jpg", 
        answer: "Gong Yoo"
    }
];

function handleEnvelopeClick(el) {
    if (!el.classList.contains('open')) {
        spawnConfetti();
        isOpen = true;
        setTimeout(() => {
            const s1 = document.getElementById('swipe-instruction');
            if (env && !env.classList.contains('swiped-left')) {
                s1.classList.add('visible');
            }
        }, 2000);
    }
    el.classList.toggle('open');
}

// Swipe Setup
if (env) {
    env.addEventListener('mousedown', (e) => startX = e.clientX);
    env.addEventListener('touchstart', (e) => startX = e.touches[0].clientX);
    env.addEventListener('mouseup', (e) => handleSwipe(e.clientX));
    env.addEventListener('touchend', (e) => handleSwipe(e.changedTouches[0].clientX));
}

function handleSwipe(endX) {
    if (!isOpen || env.classList.contains('swiped-left')) return;

    if (startX - endX > 50) { 
        env.classList.add('swiped-left');
        
        const s1 = document.getElementById('swipe-instruction');
        const movieText = document.getElementById('korean-movie-text');
        const gameContainer = document.getElementById('gameContainer');

        s1.classList.remove('visible');
        
        setTimeout(() => {
            s1.style.display = 'none';

            if (movieText) {
                movieText.classList.remove('hidden');
                movieText.classList.add('slow-reveal');
            }
            if (gameContainer) {
                document.getElementById('gameProgress').innerText = `Question 1 of ${quizData.length}`;
                gameContainer.style.display = 'flex';
                setTimeout(() => { 
                    gameContainer.style.opacity = '1';
                    gameContainer.style.transform = 'translateY(0)';
                }, 50);
            }
        }, 600);
    }
}

// Game Input Listener
document.getElementById('celebInput').addEventListener('input', function(e) {
    const val = e.target.value.toLowerCase().trim();
    const currentCorrectAnswer = quizData[currentQuestion].answer;
    
    if (val === currentCorrectAnswer.toLowerCase()) {
        this.classList.add('correct-flash');
        this.disabled = true;
        spawnConfetti();

        setTimeout(() => {
            if (currentQuestion < quizData.length - 1) {
                currentQuestion++;
                
                const celebImg = document.getElementById('celebImg');
                const celebInput = document.getElementById('celebInput');
                const gameProgress = document.getElementById('gameProgress');
                
                celebImg.style.opacity = '0';
                setTimeout(() => {
                    celebImg.src = quizData[currentQuestion].image;
                    gameProgress.innerText = `Question ${currentQuestion + 1} of ${quizData.length}`;
                    
                    celebInput.value = '';
                    celebInput.disabled = false;
                    celebInput.classList.remove('correct-flash');
                    celebImg.style.opacity = '1';
                    celebInput.focus(); 
                }, 400);

            } else {
                // ALL QUESTIONS FINISHED
                const movieText = document.getElementById('korean-movie-text');
                const gameContainer = document.getElementById('gameContainer');
                const certifiedText = document.getElementById('certified-text');
                const expressionText = document.getElementById('expression-text');
                const emojis = document.getElementById('emojiLayer');
                const backBtn = document.getElementById('backBtn');

                // Hide the Quiz and Movie Text
                movieText.classList.remove('slow-reveal');
                movieText.classList.add('hidden');
                gameContainer.style.opacity = '0';

                setTimeout(() => {
                    gameContainer.style.display = 'none';
                    
                    // Show "Certified Koreanite" message
                    if (certifiedText) {
                        certifiedText.classList.remove('hidden');
                        certifiedText.classList.add('visible');
                        spawnConfetti(); // Bonus celebration
                    }

                    // Display the message for 3 seconds, then show expressions/emojis
                    setTimeout(() => {
                        if (certifiedText) {
                            certifiedText.classList.remove('visible');
                            certifiedText.classList.add('hidden');
                        }

                        expressionText.style.display = 'block';
                        setTimeout(() => {
                            expressionText.classList.remove('hidden');
                            expressionText.classList.add('visible');
                            emojis.style.opacity = '1';
                            emojis.style.pointerEvents = 'auto';
                            emojis.style.zIndex = '100';
                            if(backBtn) backBtn.classList.add('visible');
                        }, 50);
                    }, 5000); 
                }, 600);
            }
        }, 1200);
    }
});

function resetEnvelope() {
    location.reload(); 
}

function spawnConfetti() {
    const corners = [{x:0,y:0},{x:100,y:0},{x:0,y:100},{x:100,y:100}];
    corners.forEach(c => {
        for(let i=0; i<15; i++) {
            const p = document.createElement('div');
            p.className = 'confetti';
            p.style.backgroundColor = ['#ff4d6d','#ffb3b3','#ffffff'][Math.floor(Math.random()*3)];
            p.style.left = c.x+'vw'; p.style.top = c.y+'vh';
            document.body.appendChild(p);
            p.animate([{transform:'translate(0,0)', opacity:1}, {transform:`translate(${(Math.random()-0.5)*100}vw, ${(Math.random()-0.5)*100}vh) rotate(720deg)`, opacity:0}], {duration: 2000, easing:'ease-out'}).onfinish = () => p.remove();
        }
    });
}

window.onload = () => {
    const bg = document.getElementById('heart-bg');
    if(bg) {
        for(let i=0; i<15; i++) {
            const h = document.createElement('div');
            h.className = 'bg-heart'; h.innerText = '❤️';
            h.style.left = Math.random()*100+'vw'; h.style.animationDelay = Math.random()*10+'s';
            bg.appendChild(h);
        }
    }
};

