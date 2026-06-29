
/* ===================================
   RELATIONSHIP COUNTER
=================================== */

// CHANGE THIS TO YOUR REAL START DATE
const anniversaryDate = new Date("2024-10-30T00:00:00");

function updateCounter() {

    const now = new Date();

    const difference = now - anniversaryDate;

    const days = Math.floor(
        difference / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (difference / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
        (difference / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
        (difference / 1000) % 60
    );

    document.getElementById("days").textContent =
        String(days).padStart(3, "0");

    document.getElementById("hours").textContent =
        String(hours).padStart(2, "0");

    document.getElementById("minutes").textContent =
        String(minutes).padStart(2, "0");

    document.getElementById("seconds").textContent =
        String(seconds).padStart(2, "0");
}

setInterval(updateCounter, 1000);
updateCounter();

/* ===================================
   LOVE LETTER
=================================== */

const letterModal = document.getElementById("letterModal");
const envelope = document.getElementById("openEnvelope");
const closeBtn = document.querySelector(".close-letter");

envelope.addEventListener("click", () => {
    letterModal.style.display = "flex";
});

closeBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    letterModal.style.display = "none";
});

letterModal.addEventListener("click", (e) => {

    if(e.target === letterModal){
        letterModal.style.display = "none";
    }

});

/* ===================================
   GALLERY LIGHTBOX
=================================== */

const photos =
    document.querySelectorAll(".photo-card img");

const lightbox =
    document.querySelector(".lightbox");

const lightboxImage =
    document.querySelector(".lightbox-image");

const closeLightbox =
    document.querySelector(".close-lightbox");

photos.forEach(photo => {

    photo.addEventListener("click", () => {

        lightbox.style.display = "flex";

        lightboxImage.src = photo.src;

    });

});

closeLightbox.addEventListener("click", () => {

    lightbox.style.display = "none";

});

lightbox.addEventListener("click", (e) => {

    if (e.target === lightbox) {
        lightbox.style.display = "none";
    }

});

/* ===================================
   MUSIC PLAYER
=================================== */

const musicBtn = document.getElementById("musicBtn");

const music = document.getElementById("bgMusic");

const vinyl = document.querySelector(".vinyl");

let musicPlaying = false;

// Set default volume
music.volume = 0.5;

// ===============================
// Try to autoplay when page loads
// ===============================

window.addEventListener("load", () => {

    const playPromise = music.play();

    if (playPromise !== undefined) {

        playPromise.then(() => {

            musicPlaying = true;

            musicBtn.textContent = "Pause Music";

            vinyl.style.animation =
                "spin 3s linear infinite";

        }).catch(() => {

            // Browser blocked autoplay.
            // Music will start on the first click.

        });

    }

});

// ===================================
// Start music on the first click
// (only if autoplay was blocked)
// ===================================

document.addEventListener("click", function firstInteraction() {

    if (!musicPlaying) {

        music.play();

        musicPlaying = true;

        musicBtn.textContent = "Pause Music";

        vinyl.style.animation =
            "spin 3s linear infinite";

    }

    document.removeEventListener("click", firstInteraction);

}, { once: true });

// ===============================
// Play / Pause Button
// ===============================

musicBtn.addEventListener("click", (e) => {

    // Prevent this click from triggering the
    // document click listener as well.
    e.stopPropagation();

    if (musicPlaying) {

        music.pause();

        musicBtn.textContent = "Play Music";

        vinyl.style.animation = "none";

        musicPlaying = false;

    } else {

        music.play();

        musicBtn.textContent = "Pause Music";

        vinyl.style.animation =
            "spin 3s linear infinite";

        musicPlaying = true;

    }

});

/* ===================================
   VINYL SPIN STYLE
=================================== */

const spinStyle =
document.createElement("style");

spinStyle.innerHTML = `
@keyframes spin{
    from{
        transform:rotate(0deg);
    }
    to{
        transform:rotate(360deg);
    }
}
`;

document.head.appendChild(spinStyle);

/* ===================================
   FLOATING LILY PETALS
=================================== */

const petalContainer =
    document.getElementById("petals-container");

function createPetal() {

    const petal =
        document.createElement("div");

    petal.classList.add("petal");

    const lilies = [
        "🌷",
        "🌸",
        "💮",
        "🌺"
    ];

    petal.innerHTML =
        lilies[Math.floor(
            Math.random() * lilies.length
        )];

    petal.style.left =
        Math.random() * 100 + "vw";

    petal.style.animationDuration =
        (Math.random() * 5 + 5) + "s";

    petal.style.opacity =
        Math.random();
    
    petal.style.fontSize = (Math.random()*25+20) + "px";

    petalContainer.appendChild(petal);

    setTimeout(() => {

        petal.remove();

    }, 12000);

}

setInterval(createPetal, 120);

/* ===================================
   CUSTOM CURSOR
=================================== */

document.addEventListener("mousemove", e => {

const flower = document.createElement("div");

flower.innerHTML = "🌸";

flower.classList.add("cursor-flower");

flower.style.left = e.pageX + "px";
flower.style.top = e.pageY + "px";

document.body.appendChild(flower);

setTimeout(()=>{
flower.remove();
},1000);

});

/* ===================================
   SURPRISE BUTTON
=================================== */

const surpriseBtn =
    document.getElementById("surpriseBtn");

surpriseBtn.addEventListener("click", () => {

    launchConfetti();

    setTimeout(() => {



    }, 500);

});

/* ===================================
   CONFETTI
=================================== */

function launchConfetti() {

    const emojis = [
        "🌸",
        "🌹",
        "🌷",
    ];

    for (let i = 0; i < 80; i++) {

        const confetti =
            document.createElement("div");

        confetti.innerHTML =
            emojis[
                Math.floor(
                    Math.random() * emojis.length
                )
            ];

        confetti.style.position = "fixed";

        confetti.style.left =
            Math.random() * 100 + "vw";

        confetti.style.top = "-50px";

        confetti.style.fontSize =
            (18 + Math.random() * 18) + "px";

        confetti.style.zIndex = "9999";

        confetti.style.pointerEvents = "none";

        document.body.appendChild(confetti);

        const duration =
            Math.random() * 3000 + 2500;

        const drift =
            (Math.random() * 200 - 100);

        confetti.animate(
            [
                {
                    transform:
                        `translate(0px,0px) rotate(0deg)`,
                    opacity: 1
                },
                {
                    transform:
                        `translate(${drift}px,100vh) rotate(720deg)`,
                    opacity: 1
                }
            ],
            {
                duration: duration,
                easing: "linear"
            }
        );

        setTimeout(() => {
            confetti.remove();
        }, duration);

    }
}
/* ===================================
   SCROLL REVEAL
=================================== */

const revealElements =
document.querySelectorAll(
    ".story-card, .photo-card, .counter-card"
);

const revealObserver =
new IntersectionObserver(
(entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";
            entry.target.style.transform =
                "translateY(0)";

        }

    });

},
{
    threshold: 0.2
}
);

revealElements.forEach(el => {

    el.style.opacity = "0";

    el.style.transform =
        "translateY(50px)";

    el.style.transition =
        "all .8s ease";

    revealObserver.observe(el);

});

// ===============================
// WELCOME POPUP
// ===============================

const welcomePopup = document.getElementById("welcomePopup");
const enterWebsite = document.getElementById("enterWebsite");

enterWebsite.addEventListener("click", () => {

    welcomePopup.classList.add("hide");

    setTimeout(() => {

        welcomePopup.remove();

    }, 600);

});