// --- CONFIGURATION ---
const photos = [
    { src: 'photo1.jpg', cap: "Your smile has a way of making ordinary moments feel brighter." },
    { src: 'photo2.jpg', cap: "Kindness always looks beautiful on you." },
    { src: 'photo3.jpg', cap: "Some people make every memory a little more special." },
    { src: 'photo4.jpg', cap: "Never stop smiling." },
    { src: 'photo5.jpg', cap: "Your positivity is one of your greatest qualities." },
    { src: 'photo6.jpg', cap: "Happiness looks beautiful on you." },
    { src: 'photo7.jpg', cap: "Stay exactly the way you are." },
    { src: 'photo8.jpg', cap: "Keep shining." },
    { src: 'photo9.jpg', cap: "The world is brighter because of people like you." },
    { src: 'photo10.jpg', cap: "Every smile tells a story." },
    { src: 'photo11.jpg', cap: "Keep chasing your dreams." },
    { src: 'photo12.jpg', cap: "Believe in yourself." },
    { src: 'photo13.jpg', cap: "May happiness always find you." },
    { src: 'photo14.jpg', cap: "Stay happy forever." },
    { src: 'photo15.jpg', cap: "Happy Birthday Vanshika 💜" }
];

const secretMessages = [
    "Stay Happy", "Keep Smiling", "Dream Big", "Believe In Yourself",
    "Stay Blessed", "You Are Amazing", "Never Lose Your Kindness", "Shine Bright", "Always Be You"
];

let currentPhotoIndex = 0;
const music = document.getElementById('bgMusic');

// --- STAR BACKGROUND SYSTEM ---
const starCanvas = document.getElementById('starCanvas');
const ctx = starCanvas.getContext('2d');
let stars = [];

function initStars() {
    starCanvas.width = window.innerWidth;
    starCanvas.height = window.innerHeight;
    stars = [];
    for (let i = 0; i < 300; i++) {
        stars.push({
            x: Math.random() * starCanvas.width,
            y: Math.random() * starCanvas.height,
            size: Math.random() * 2,
            opacity: Math.random(),
            speed: Math.random() * 0.02
        });
    }
}

function animateStars() {
    ctx.clearRect(0, 0, starCanvas.width, starCanvas.height);
    stars.forEach(s => {
        ctx.fillStyle = `rgba(255, 255, 255, ${s.opacity})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
        s.opacity += s.speed;
        if (s.opacity > 1 || s.opacity < 0) s.speed *= -1;
    });
    requestAnimationFrame(animateStars);
}

// --- CORE NAVIGATION ---
function nextSection(id) {
    document.querySelectorAll('section').forEach(s => s.classList.remove('active'));
    document.getElementById(id).classList.add('active');
    
    if(id === 'gallery') startGallery();
}

// --- LOADING LOGIC ---
window.onload = () => {
    initStars();
    animateStars();
    setTimeout(() => {
        document.getElementById('loading-screen').classList.remove('active');
        nextSection('intro');
        typeWriter("intro-text", "Sometimes life quietly gifts us people...\nwho unknowingly become\nbeautiful memories.");
    }, 2500);
};

// --- MOUSE GLOW ---
window.addEventListener('mousemove', (e) => {
    const glow = document.getElementById('mouseGlow');
    glow.style.left = e.clientX + 'px';
    glow.style.top = e.clientY + 'px';
});

// --- TYPEWRITER EFFECT ---
function typeWriter(elementId, text, speed = 50) {
    const el = document.getElementById(elementId);
    el.innerHTML = "";
    let i = 0;
    function type() {
        if (i < text.length) {
            el.innerHTML += text.charAt(i) === "\n" ? "<br>" : text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    type();
}

// --- START JOURNEY ---
function startExperience() {
    music.volume = 0;
    music.play();
    let vol = 0;
    const fadeMusic = setInterval(() => {
        if (vol < 0.5) {
            vol += 0.05;
            music.volume = vol;
        } else clearInterval(fadeMusic);
    }, 200);
    nextSection('greeting');
}

// --- GALLERY LOGIC ---
function startGallery() {
    updateGallery();
}

function updateGallery() {
    const img = document.getElementById('gallery-img');
    const cap = document.getElementById('gallery-caption');
    
    img.classList.remove('zoom');
    img.style.opacity = 0;
    
    setTimeout(() => {
        img.src = photos[currentPhotoIndex].src;
        img.style.opacity = 1;
        img.classList.add('zoom');
        typeWriter('gallery-caption', photos[currentPhotoIndex].cap, 40);
    }, 500);
}

function nextPhoto() {
    currentPhotoIndex++;
    if (currentPhotoIndex < photos.length) {
        updateGallery();
    } else {
        nextSection('letter-section');
    }
}

// --- LETTER LOGIC ---
function openLetter() {
    document.querySelector('.envelope-wrapper').classList.add('open');
    setTimeout(() => {
        document.querySelector('.letter-next-btn').style.display = 'block';
    }, 1500);
}

// --- UNBOX GIFT & FIREWORKS ---
function unboxGift() {
    document.getElementById('giftBox').classList.add('open');
    document.querySelector('.gift-hint').innerHTML = "Surprise! 💜";
    
    // Smooth music volume increase
    let vol = music.volume;
    const boostMusic = setInterval(() => {
        if (vol < 0.9) {
            vol += 0.05;
            music.volume = vol;
        } else clearInterval(boostMusic);
    }, 100);

    createFireworks();
    setTimeout(() => nextSection('final-screen'), 5000);
}

// --- FIREWORKS SYSTEM (Simplified Canvas) ---
function createFireworks() {
    const fwCanvas = document.getElementById('fireworksCanvas');
    const fwCtx = fwCanvas.getContext('2d');
    fwCanvas.width = window.innerWidth;
    fwCanvas.height = window.innerHeight;
    
    let particles = [];
    
    function createParticle(x, y) {
        for(let i=0; i<30; i++) {
            particles.push({
                x, y,
                dx: (Math.random() - 0.5) * 8,
                dy: (Math.random() - 0.5) * 8,
                radius: Math.random() * 3,
                color: `hsl(${Math.random() * 360}, 100%, 70%)`,
                life: 100
            });
        }
    }

    function animate() {
        fwCtx.clearRect(0,0,fwCanvas.width, fwCanvas.height);
        if(Math.random() < 0.05) createParticle(Math.random() * fwCanvas.width, Math.random() * fwCanvas.height/2);
        
        particles.forEach((p, i) => {
            p.x += p.dx;
            p.y += p.dy;
            p.life--;
            fwCtx.fillStyle = p.color;
            fwCtx.beginPath();
            fwCtx.arc(p.x, p.y, p.radius, 0, Math.PI*2);
            fwCtx.fill();
            if(p.life <= 0) particles.splice(i, 1);
        });
        requestAnimationFrame(animate);
    }
    animate();
}

// --- SECRET ENDING ---
function startSecretEnding() {
    nextSection('secret-ending');
    const field = document.getElementById('star-field-interactive');
    for(let i=0; i<20; i++) {
        const s = document.createElement('div');
        s.className = 'interactive-star';
        s.style.left = Math.random() * 90 + 5 + '%';
        s.style.top = Math.random() * 90 + 5 + '%';
        s.onclick = () => {
            const msg = secretMessages[Math.floor(Math.random() * secretMessages.length)];
            document.getElementById('star-message').innerText = msg;
            s.style.transform = 'scale(3)';
            s.style.opacity = '0';
        };
        field.appendChild(s);
    }
}

// Handle resize
window.addEventListener('resize', initStars);