/* ============================================= */
/*  💖 Mission: Make Her Smile Again - Main JS   */
/*  Easy to read & beginner friendly!            */
/* ============================================= */

// =============================================
// 🌍 GLOBAL VARIABLES
// =============================================
let currentSection = 0;
const totalSections = 5;
let musicPlaying = false;
let sliderIndex = 0;
let sliderAutoPlay;
let noButtonMoveCount = 0;

// =============================================
// 🚀 INITIALIZE WHEN PAGE LOADS
// =============================================
document.addEventListener('DOMContentLoaded', function () {
    createFloatingHearts();
    startTypewriter();
    setupNavDots();
    setupButtons();
    setupAngerButtons();
    setupMovingButton();
    setupSlider();
    setupRestartButton();
    setupMusic();
    triggerFadeAnimations();
});

// =============================================
// 💕 FLOATING HEARTS ANIMATION
// =============================================
function createFloatingHearts() {
    const container = document.getElementById('heartsContainer');
    const heartEmojis = ['💖', '💗', '💕', '💓', '💝', '♥️', '🩷', '🤍'];

    // Create initial hearts
    for (let i = 0; i < 15; i++) {
        setTimeout(() => spawnHeart(container, heartEmojis), i * 600);
    }

    // Keep spawning hearts
    setInterval(() => spawnHeart(container, heartEmojis), 2000);
}

function spawnHeart(container, emojis) {
    const heart = document.createElement('span');
    heart.classList.add('floating-heart');
    heart.textContent = emojis[Math.floor(Math.random() * emojis.length)];

    // Random position & size
    heart.style.left = Math.random() * 100 + '%';
    heart.style.fontSize = (Math.random() * 1.5 + 0.8) + 'rem';
    heart.style.animationDuration = (Math.random() * 6 + 6) + 's';
    heart.style.animationDelay = Math.random() * 2 + 's';

    container.appendChild(heart);

    // Remove after animation ends to keep page clean
    setTimeout(() => heart.remove(), 14000);
}

// =============================================
// ⌨️ TYPEWRITER EFFECT
// =============================================
function startTypewriter() {
    const lines = [
        "Hey… 👋",
        "",
        "This is not about THAT topic 👀",
        "Promise.",
        "",
        "Just 2 minutes…",
        "",
        "If you still feel angry after this,",
        "I'll accept my punishment 😌"
    ];

    const typewriterEl = document.getElementById('typewriter');
    const startBtn = document.getElementById('startBtn');

    let lineIndex = 0;
    let charIndex = 0;
    let currentText = '';

    // Add cursor
    const cursor = document.createElement('span');
    cursor.classList.add('cursor');
    typewriterEl.appendChild(cursor);

    function type() {
        if (lineIndex < lines.length) {
            const currentLine = lines[lineIndex];

            if (charIndex < currentLine.length) {
                currentText += currentLine[charIndex];
                typewriterEl.innerHTML = currentText;
                typewriterEl.appendChild(cursor);
                charIndex++;
                setTimeout(type, 50 + Math.random() * 40);
            } else {
                // Line done, move to next
                currentText += '\n';
                lineIndex++;
                charIndex = 0;
                setTimeout(type, 400);
            }
        } else {
            // All done, show the button
            cursor.remove();
            startBtn.classList.remove('hidden');
            startBtn.style.animation = 'fadeInSection 1s ease';
        }
    }

    // Start typing after a short delay
    setTimeout(type, 800);
}

// =============================================
// 📍 NAVIGATION DOTS
// =============================================
function setupNavDots() {
    const dots = document.querySelectorAll('.dot');

    dots.forEach(dot => {
        dot.addEventListener('click', function () {
            const targetSection = parseInt(this.dataset.section);
            goToSection(targetSection);
        });
    });
}

function updateDots() {
    const dots = document.querySelectorAll('.dot');
    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentSection);
    });
}

// =============================================
// 🔄 SECTION NAVIGATION
// =============================================
function goToSection(index) {
    if (index < 0 || index >= totalSections || index === currentSection) return;

    // Hide current section
    const sections = document.querySelectorAll('.section');
    sections[currentSection].classList.remove('active');

    // Show new section
    currentSection = index;
    sections[currentSection].classList.add('active');

    // Update dots
    updateDots();

    // Trigger animations for new section
    triggerFadeAnimations();

    // Special actions per section
    if (currentSection === 1) animateApologySection();
    if (currentSection === 3) startSliderAutoPlay();
    if (currentSection !== 3) stopSliderAutoPlay();

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// =============================================
// 🔘 BUTTON SETUP
// =============================================
function setupButtons() {
    // "Open With Care" button
    document.getElementById('startBtn').addEventListener('click', function () {
        goToSection(1);
        tryPlayMusic();
    });

    // All "Next" buttons
    document.querySelectorAll('.next-btn').forEach(btn => {
        btn.addEventListener('click', function () {
            const nextIndex = parseInt(this.dataset.next);
            goToSection(nextIndex);
        });
    });
}

// =============================================
// 💔 APOLOGY SECTION ANIMATIONS
// =============================================
function animateApologySection() {
    const brokenHeart = document.getElementById('brokenHeart');
    const wholeHeart = document.getElementById('wholeHeart');

    // Start with broken heart, then make it whole
    brokenHeart.classList.remove('hidden');
    wholeHeart.classList.add('hidden');

    setTimeout(() => {
        brokenHeart.classList.add('hidden');
        wholeHeart.classList.remove('hidden');
    }, 3000);
}

// =============================================
// 😜 ANGER BUTTONS (Interactive Section)
// =============================================
function setupAngerButtons() {
    const buttons = document.querySelectorAll('.anger-btn');
    const responseDiv = document.getElementById('angerResponse');
    const toSliderBtn = document.getElementById('toSliderBtn');
    const movingBtnContainer = document.getElementById('movingBtnContainer');

    const responses = {
        angry: {
            text: "😡 Okay okay… Level of anger: DETECTED.<br><br>🚨 Deploying extra cuteness…<br>🧸 Sending virtual teddy bears…<br>🍫 Emergency chocolate protocol activated!",
            color: '#ff4757'
        },
        little: {
            text: "📊 Progress! I repeat, PROGRESS! 📈<br><br>Anger Level: Dropping! ⬇️<br>Cuteness Shield: Active! 🛡️<br>We're getting somewhere! 💪😊",
            color: '#f7b731'
        },
        no: {
            text: "🎉 WAIT REALLY?!<br><br>Hold on… let me celebrate for a second… 🥳🎊<br><br>You're the BEST! 💖",
            color: '#26de81'
        }
    };

    buttons.forEach(btn => {
        btn.addEventListener('click', function () {
            const response = responses[this.dataset.response];

            responseDiv.innerHTML = response.text;
            responseDiv.style.borderColor = response.color;
            responseDiv.classList.remove('hidden');

            // If "NO" → show fireworks!
            if (this.dataset.response === 'no') {
                launchFireworks();
            }

            // Show moving button game after response
            setTimeout(() => {
                movingBtnContainer.classList.remove('hidden');
                movingBtnContainer.style.animation = 'fadeInSection 0.8s ease';
            }, 1500);

            // Show "next" button
            setTimeout(() => {
                toSliderBtn.classList.remove('hidden');
                toSliderBtn.style.animation = 'fadeInSection 0.8s ease';
            }, 3000);
        });
    });
}

// =============================================
// 🎮 MOVING "NO" BUTTON GAME
// =============================================
function setupMovingButton() {
    const noBtn = document.getElementById('movingNoBtn');
    const yesBtn = document.querySelector('.moving-yes-btn');
    const forgiveResponse = document.getElementById('forgiveResponse');

    // No button runs away on hover!
    noBtn.addEventListener('mouseenter', function () {
        moveNoButton(this);
    });

    noBtn.addEventListener('touchstart', function (e) {
        e.preventDefault();
        moveNoButton(this);
    });

    // Yes button triggers happiness
    yesBtn.addEventListener('click', function () {
        forgiveResponse.innerHTML = "🥰 I KNEW IT! You can't stay mad at me forever! 💖✨";
        forgiveResponse.classList.remove('hidden');
        this.style.transform = 'scale(1.2)';
        this.style.boxShadow = '0 0 30px rgba(38, 222, 129, 0.6)';
        launchMiniConfetti(document.getElementById('movingBtnContainer'));
    });
}

function moveNoButton(btn) {
    noButtonMoveCount++;
    const wrapper = btn.closest('.moving-btn-wrapper');
    const wrapperRect = wrapper.getBoundingClientRect();

    // Calculate random position within wrapper bounds
    const maxX = wrapperRect.width - btn.offsetWidth - 20;
    const maxY = 60;

    const randomX = Math.random() * maxX - maxX / 2;
    const randomY = Math.random() * maxY - maxY / 2;

    btn.style.transform = `translate(${randomX}px, ${randomY}px)`;
    btn.style.transition = 'transform 0.2s ease';

    // After several tries, make button smaller
    if (noButtonMoveCount > 5) {
        btn.style.fontSize = '0.7rem';
        btn.style.padding = '6px 15px';
    }
    if (noButtonMoveCount > 10) {
        btn.textContent = '😅 Fine...';
        btn.style.opacity = '0.5';
    }
}

// =============================================
// 🌸 CARD SLIDER
// =============================================
function setupSlider() {
    const track = document.getElementById('sliderTrack');
    const slides = track.querySelectorAll('.slide-card');
    const dotsContainer = document.getElementById('sliderDots');
    const prevBtn = document.getElementById('sliderPrev');
    const nextBtn = document.getElementById('sliderNext');
    const totalSlides = slides.length;

    // Create dots
    for (let i = 0; i < totalSlides; i++) {
        const dot = document.createElement('span');
        dot.classList.add('slider-dot');
        if (i === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToSlide(i));
        dotsContainer.appendChild(dot);
    }

    // Arrow buttons
    prevBtn.addEventListener('click', () => {
        goToSlide(sliderIndex === 0 ? totalSlides - 1 : sliderIndex - 1);
    });

    nextBtn.addEventListener('click', () => {
        goToSlide(sliderIndex === totalSlides - 1 ? 0 : sliderIndex + 1);
    });

    // Touch support
    let touchStartX = 0;
    let touchEndX = 0;

    track.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    track.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        const diff = touchStartX - touchEndX;
        if (Math.abs(diff) > 50) {
            if (diff > 0) {
                goToSlide(sliderIndex === totalSlides - 1 ? 0 : sliderIndex + 1);
            } else {
                goToSlide(sliderIndex === 0 ? totalSlides - 1 : sliderIndex - 1);
            }
        }
    }, { passive: true });

    function goToSlide(index) {
        sliderIndex = index;
        track.style.transform = `translateX(-${sliderIndex * 100}%)`;

        // Update dots
        dotsContainer.querySelectorAll('.slider-dot').forEach((dot, i) => {
            dot.classList.toggle('active', i === sliderIndex);
        });
    }
}

function startSliderAutoPlay() {
    stopSliderAutoPlay();
    sliderAutoPlay = setInterval(() => {
        const totalSlides = document.querySelectorAll('.slide-card').length;
        const nextIndex = sliderIndex === totalSlides - 1 ? 0 : sliderIndex + 1;
        sliderIndex = nextIndex;

        const track = document.getElementById('sliderTrack');
        track.style.transform = `translateX(-${sliderIndex * 100}%)`;

        document.querySelectorAll('.slider-dot').forEach((dot, i) => {
            dot.classList.toggle('active', i === sliderIndex);
        });
    }, 3500);
}

function stopSliderAutoPlay() {
    if (sliderAutoPlay) {
        clearInterval(sliderAutoPlay);
        sliderAutoPlay = null;
    }
}

// =============================================
// 🎆 FIREWORKS (for "NO" anger response)
// =============================================
function launchFireworks() {
    const canvas = document.getElementById('fireworksCanvas');
    const ctx = canvas.getContext('2d');

    canvas.classList.remove('hidden');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = [];
    const colors = ['#ff6b9d', '#c44dff', '#f7b731', '#26de81', '#ff4757', '#4dc9f6', '#ffffff'];

    // Create multiple explosion points
    for (let burst = 0; burst < 5; burst++) {
        setTimeout(() => {
            const cx = Math.random() * canvas.width * 0.6 + canvas.width * 0.2;
            const cy = Math.random() * canvas.height * 0.4 + canvas.height * 0.1;

            for (let i = 0; i < 60; i++) {
                const angle = (Math.PI * 2 * i) / 60;
                const speed = Math.random() * 4 + 2;
                particles.push({
                    x: cx,
                    y: cy,
                    vx: Math.cos(angle) * speed,
                    vy: Math.sin(angle) * speed,
                    life: 1,
                    color: colors[Math.floor(Math.random() * colors.length)],
                    size: Math.random() * 3 + 1
                });
            }
        }, burst * 400);
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        for (let i = particles.length - 1; i >= 0; i--) {
            const p = particles[i];
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.05; // gravity
            p.life -= 0.012;

            if (p.life <= 0) {
                particles.splice(i, 1);
                continue;
            }

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fillStyle = p.color;
            ctx.globalAlpha = p.life;
            ctx.fill();
        }

        ctx.globalAlpha = 1;

        if (particles.length > 0) {
            requestAnimationFrame(animate);
        } else {
            // Fade out canvas
            setTimeout(() => canvas.classList.add('hidden'), 500);
        }
    }

    animate();
}

// =============================================
// 🎊 CONFETTI (for final section)
// =============================================
function launchConfetti() {
    const container = document.getElementById('confettiCanvas');
    container.innerHTML = '';
    const colors = ['#ff6b9d', '#c44dff', '#f7b731', '#26de81', '#4dc9f6', '#ff4757', '#ffa502', '#ffffff', '#ff9ec6'];

    for (let i = 0; i < 120; i++) {
        setTimeout(() => {
            const piece = document.createElement('div');
            piece.classList.add('confetti-piece');

            const color = colors[Math.floor(Math.random() * colors.length)];
            const shapes = ['circle', 'square', 'rectangle'];
            const shape = shapes[Math.floor(Math.random() * shapes.length)];

            piece.style.left = Math.random() * 100 + '%';
            piece.style.backgroundColor = color;
            piece.style.animationDuration = (Math.random() * 2 + 2) + 's';
            piece.style.animationDelay = Math.random() * 0.5 + 's';

            if (shape === 'circle') {
                piece.style.borderRadius = '50%';
                piece.style.width = (Math.random() * 8 + 6) + 'px';
                piece.style.height = piece.style.width;
            } else if (shape === 'rectangle') {
                piece.style.width = (Math.random() * 6 + 4) + 'px';
                piece.style.height = (Math.random() * 14 + 10) + 'px';
                piece.style.borderRadius = '2px';
            } else {
                piece.style.width = (Math.random() * 8 + 6) + 'px';
                piece.style.height = piece.style.width;
                piece.style.borderRadius = '2px';
            }

            container.appendChild(piece);

            // Cleanup
            setTimeout(() => piece.remove(), 4500);
        }, i * 30);
    }
}

function launchMiniConfetti(container) {
    const colors = ['#ff6b9d', '#26de81', '#f7b731', '#4dc9f6'];
    for (let i = 0; i < 20; i++) {
        const piece = document.createElement('div');
        piece.classList.add('confetti-piece');
        piece.style.left = (40 + Math.random() * 20) + '%';
        piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        piece.style.animationDuration = (Math.random() * 1.5 + 1) + 's';
        piece.style.width = '6px';
        piece.style.height = '6px';
        piece.style.borderRadius = '50%';
        container.style.position = 'relative';
        container.appendChild(piece);
        setTimeout(() => piece.remove(), 3000);
    }
}

// =============================================
// 💖 RESTART BUTTON
// =============================================
function setupRestartButton() {
    document.getElementById('restartBtn').addEventListener('click', function () {
        // Launch big confetti!
        launchConfetti();

        // Increase music volume smoothly
        const music = document.getElementById('bgMusic');
        if (musicPlaying) {
            let vol = music.volume;
            const fadeIn = setInterval(() => {
                if (vol < 0.6) {
                    vol += 0.05;
                    music.volume = Math.min(vol, 0.6);
                } else {
                    clearInterval(fadeIn);
                }
            }, 100);
        }

        // Show message
        this.innerHTML = '<span>💖 Here\'s to new beginnings!</span>';
        this.style.pointerEvents = 'none';

        // After confetti, return to relaxed volume
        setTimeout(() => {
            if (musicPlaying) {
                let vol = music.volume;
                const fadeOut = setInterval(() => {
                    if (vol > 0.25) {
                        vol -= 0.03;
                        music.volume = Math.max(vol, 0.25);
                    } else {
                        clearInterval(fadeOut);
                    }
                }, 100);
            }
        }, 5000);
    });
}

// =============================================
// 🔊 BACKGROUND MUSIC
// =============================================
function setupMusic() {
    const musicBtn = document.getElementById('musicToggle');
    const music = document.getElementById('bgMusic');
    music.volume = 0.25;

    musicBtn.addEventListener('click', function () {
        if (musicPlaying) {
            music.pause();
            musicPlaying = false;
            this.innerHTML = '<i class="fas fa-volume-mute"></i>';
            this.classList.remove('playing');
        } else {
            music.play().then(() => {
                musicPlaying = true;
                this.innerHTML = '<i class="fas fa-volume-up"></i>';
                this.classList.add('playing');
            }).catch(() => {
                // Browser blocked autoplay, that's fine
                console.log('Music play blocked by browser. User must interact first.');
            });
        }
    });
}

function tryPlayMusic() {
    const music = document.getElementById('bgMusic');
    const musicBtn = document.getElementById('musicToggle');

    if (!musicPlaying) {
        music.play().then(() => {
            musicPlaying = true;
            musicBtn.innerHTML = '<i class="fas fa-volume-up"></i>';
            musicBtn.classList.add('playing');
        }).catch(() => {
            // Silently fail - user can click music button manually
        });
    }
}

// =============================================
// ✨ FADE-IN ANIMATIONS ON SECTION ENTER
// =============================================
function triggerFadeAnimations() {
    const activeSection = document.querySelector('.section.active');
    if (!activeSection) return;

    const fadeElements = activeSection.querySelectorAll('.fade-in-up');
    fadeElements.forEach((el, index) => {
        el.classList.remove('visible');
        setTimeout(() => {
            el.classList.add('visible');
        }, 200 + index * 200);
    });
}

// =============================================
// ⌨️ KEYBOARD NAVIGATION
// =============================================
document.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        if (currentSection < totalSections - 1) {
            goToSection(currentSection + 1);
        }
    }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        if (currentSection > 0) {
            goToSection(currentSection - 1);
        }
    }
});
