document.addEventListener("DOMContentLoaded", () => {
    const smallText = "Hi, I'm";
    const bigText = "Rachel Dai";

    const smallElement = document.getElementById("typing-small");
    const bigElement = document.getElementById("typing-big");
    const aboutSection = document.querySelector(".about");

    let i = 0;
    let j = 0;

    let smallTimer = null;
    let bigTimer = null;

    function resetTyping() {
        i = 0;
        j = 0;
        smallElement.textContent = "";
        bigElement.textContent = "";

        clearTimeout(smallTimer);
        clearTimeout(bigTimer);
    }

    function typeSmall() {
        if (i < smallText.length) {
            smallElement.textContent += smallText[i];
            i++;
            smallTimer = setTimeout(typeSmall, 80);
        } else {
            bigTimer = setTimeout(typeBig, 200);
        }
    }

    function typeBig() {
        if (j < bigText.length) {
            bigElement.textContent += bigText[j];
            j++;
            bigTimer = setTimeout(typeBig, 100);
        }
    }

    const observer = new IntersectionObserver((entries) => {
        const span = document.querySelector('.info-box .text span');
        if (span) span.style.opacity = "0";
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                resetTyping();
                typeSmall();
                setTimeout(() => {
                    const span = document.querySelector('.info-box .text span');
                    if (span) span.style.opacity = "1";
                }, 2000);
            }
        });
    }, {
        threshold: 0.2
    });

    observer.observe(aboutSection);
});

// Function to reset the GIF
function resetGif() {
    const gifImage = document.querySelector(".about-container img");
    const originalSrc = gifImage.src.split('?')[0]; // Get the path without existing timestamps
    
    gifImage.src = originalSrc + "?t=" + new Date().getTime();
}
setInterval(resetGif, 3510); 

const aboutSection = document.querySelector(".about");
const quoteSection = document.querySelector(".quote-section");

window.addEventListener("scroll", () => {
    const rect = aboutSection.getBoundingClientRect();
    const windowHeight = window.innerHeight;

    let progress = 1 - (rect.bottom / windowHeight);

    progress = progress * 2.5;

    const clamped = Math.min(1, Math.max(0, progress));

    aboutSection.style.opacity = 1 - clamped;
});

window.addEventListener("scroll", () => {
    const rect = aboutSection.getBoundingClientRect();
    const windowHeight = window.innerHeight;

    let progress = 1 - (rect.bottom / windowHeight);

    progress = progress * 2.5;

    const clamped = Math.min(1, Math.max(0, progress));

    quoteSection.style.opacity = 1 - clamped;
});

const quotes = [
    "Every sunrise is a second chance to shine.",
    "Small progress is still progress.",
    "You become what you consistently do.",
    "Believe you can and you're halfway there.",
    "Don't count the days, make the days count.",
    "The only way out is through.",
    "Change your thoughts and you change your world.",
    "Our greatest glory is not in never falling, but in rising every time we fall.",
    "You miss 100% of the shots you don't take.",
    "Success is not final, failure is not fatal.",
    "Do what you can, with what you have, where you are.",
    "Focus on progress, not perfection.",
    "Keep your face towards the sunshine and shadows will fall behind you.",
    "A ship can't control the wind, but it can adjust its sails."
];

let lastIndex = -1;

function newQuote() {
    const quoteElement = document.getElementById("quote");

    let randomIndex;
    do {
        randomIndex = Math.floor(Math.random() * quotes.length);
    } while (randomIndex === lastIndex);

    lastIndex = randomIndex;
    quoteElement.textContent = quotes[randomIndex];
}

/* =========================
   PARTICLES
========================= */

const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

function resizeCanvas(){
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

resizeCanvas();

window.addEventListener("resize", resizeCanvas);

const particles = [];

for(let i = 0; i < 140; i++){

    particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,

        size: Math.random() * 3 + 1,

        speedX: (Math.random() - 0.5) * 0.4,
        speedY: (Math.random() - 0.5) * 0.4,

        opacity: Math.random() * 0.5 + 0.2
    });
}

function animateParticles(){

    ctx.clearRect(0,0,canvas.width,canvas.height);

    particles.forEach(p => {

        p.x += p.speedX;
        p.y += p.speedY;

        if(p.x > canvas.width) p.x = 0;
        if(p.x < 0) p.x = canvas.width;

        if(p.y > canvas.height) p.y = 0;
        if(p.y < 0) p.y = canvas.height;

        ctx.beginPath();

        ctx.arc(p.x,p.y,p.size,0,Math.PI * 2);

        ctx.fillStyle = `rgba(255,255,255,${p.opacity})`;

        ctx.fill();
    });

    requestAnimationFrame(animateParticles);
}

animateParticles();

/* =========================
   CONSTELLATION EFFECT
========================= */

const constellation = document.getElementById("constellation");
const cctx = constellation.getContext("2d");

function resizeConstellation() {
    constellation.width = constellation.offsetWidth;
    constellation.height = constellation.offsetHeight;
}

resizeConstellation();
window.addEventListener("resize", resizeConstellation);

const mouse = {
    x: null,
    y: null
};

window.addEventListener("mousemove", (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
});

const stars = [];

for(let i = 0; i < 80; i++) {
    stars.push({
        x: Math.random() * constellation.width,
        y: Math.random() * constellation.height,

        vx: (Math.random() - 0.5) * 0.2,
        vy: (Math.random() - 0.5) * 0.2,

        radius: Math.random() * 2 + 1
    });
}

function drawConstellation() {

    cctx.clearRect(0,0,constellation.width,constellation.height);

    for(let i = 0; i < stars.length; i++) {

        const s = stars[i];

        s.x += s.vx;
        s.y += s.vy;

        if(s.x < 0 || s.x > constellation.width) s.vx *= -1;
        if(s.y < 0 || s.y > constellation.height) s.vy *= -1;

        /* mouse attraction */

        if(mouse.x && mouse.x < window.innerWidth * 0.5){

            const dx = mouse.x - s.x;
            const dy = mouse.y - s.y;

            const dist = Math.sqrt(dx * dx + dy * dy);

            if(dist < 120){
                s.x -= dx * 0.002;
                s.y -= dy * 0.002;
            }
        }

        /* star */

        cctx.beginPath();
        cctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        cctx.fillStyle = "rgba(255,255,255,1)";
        cctx.fill();

        /* lines */

        for(let j = i + 1; j < stars.length; j++) {

            const s2 = stars[j];

            const dx = s.x - s2.x;
            const dy = s.y - s2.y;

            const dist = Math.sqrt(dx * dx + dy * dy);

            if(dist < 120){

                cctx.beginPath();
                cctx.moveTo(s.x, s.y);
                cctx.lineTo(s2.x, s2.y);

                cctx.strokeStyle = `rgba(255,255,255,${0.18 - dist / 900})`;
                cctx.lineWidth = 4;

                cctx.stroke();
            }
        }
    }

    requestAnimationFrame(drawConstellation);
}

drawConstellation();

const constellation2 = document.getElementById("constellation2");
const cctx2 = constellation2.getContext("2d");

function resizeConstellation2() {
    constellation2.width = constellation2.offsetWidth;
    constellation2.height = constellation2.offsetHeight;
}

resizeConstellation2();
window.addEventListener("resize", resizeConstellation2);

const stars2 = [];

for (let i = 0; i < 90; i++) {
    stars2.push({
        x: Math.random() * constellation2.width,
        y: Math.random() * constellation2.height,
        vx: (Math.random() - 0.5) * 0.15,
        vy: (Math.random() - 0.5) * 0.15,
        radius: Math.random() * 1.8 + 0.8
    });
}

function drawConstellation2() {

    cctx2.clearRect(0, 0, constellation2.width, constellation2.height);

    for (let i = 0; i < stars2.length; i++) {

        const s = stars2[i];

        s.x += s.vx;
        s.y += s.vy;

        if (s.x < 0 || s.x > constellation2.width) s.vx *= -1;
        if (s.y < 0 || s.y > constellation2.height) s.vy *= -1;

        // draw star
        cctx2.beginPath();
        cctx2.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        cctx2.fillStyle = "rgba(255,255,255,0.9)";
        cctx2.fill();

        // connections
        for (let j = i + 1; j < stars2.length; j++) {

            const s2 = stars2[j];

            const dx = s.x - s2.x;
            const dy = s.y - s2.y;

            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < 110) {
                cctx2.beginPath();
                cctx2.moveTo(s.x, s.y);
                cctx2.lineTo(s2.x, s2.y);

                cctx2.strokeStyle = `rgba(255,255,255,${0.15 - dist / 800})`;
                cctx2.lineWidth = 2;
                cctx2.stroke();
            }
        }
    }

    requestAnimationFrame(drawConstellation2);
}

drawConstellation2();

/* =========================
   SQUISHY ORB
========================= */

const orb = document.querySelector(".hero-orb");

let mouseX = 0;
let mouseY = 0;

let currentX = 0;
let currentY = 0;

let velocityX = 0;
let velocityY = 0;

window.addEventListener("mousemove", (e) => {

    mouseX = (e.clientX / window.innerWidth - 0.5) * 80;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 80;

});

function animateOrb(){

    const spring = 0.04;
    const friction = 0.3;

    velocityX += (mouseX - currentX) * spring;
    velocityY += (mouseY - currentY) * spring;

    velocityX *= friction;
    velocityY *= friction;

    currentX += velocityX;
    currentY += velocityY;

    const floatY = Math.sin(Date.now() * 0.0012) * 10;

    /* stretch based on movement speed */

    const stretchX = 1 + Math.abs(velocityX) * 0.017;
    const stretchY = 1 + Math.abs(velocityY) * 0.017;

    orb.style.transform = `
    translateY(-50%)
    translate(${currentX}px, ${currentY + floatY}px)
    rotate(${velocityX * 0.25}deg)
    scale(${stretchX}, ${stretchY})
    `;

    requestAnimationFrame(animateOrb);
}

animateOrb();

const fadeSections = document.querySelectorAll('.fade-section');

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
                entry.target.classList.remove('hide');
            } else {
                entry.target.classList.remove('show');
                entry.target.classList.add('hide');
            }
        });
    },
    {
        threshold: 0.2
    }
);

fadeSections.forEach((section) => {
    observer.observe(section);
});

const flowers = document.querySelectorAll('.scroll-flower');

window.addEventListener('scroll', () => {

    const scrollY = window.scrollY;

    flowers.forEach((flower, index) => {

        const direction = index % 2 === 0 ? 1 : -1;

        flower.style.transform =
            `rotate(${scrollY * 0.15 * direction}deg)`;
    });

});

const buttons = document.querySelectorAll(".award-filters button");
const grid = document.querySelector(".awards-grid");

// immutable snapshot of original cards
const allCards = [...document.querySelectorAll(".awards-card")];

function render(category) {
    grid.innerHTML = "";

    const filtered = allCards.filter(card => {
        return category === "all" || card.classList.contains(category);
    });

    filtered.forEach(card => {
        const clone = card.cloneNode(true);
        clone.classList.add("show");
        clone.classList.remove("hide");
        grid.appendChild(clone);
    });
}

buttons.forEach(btn => {
    btn.addEventListener("click", () => {
        buttons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        render(btn.dataset.filter);
    });
});

window.addEventListener("DOMContentLoaded", () => {
    render("coding");
});