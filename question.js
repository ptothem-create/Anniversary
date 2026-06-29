const yesBtn = document.getElementById("yesBtn");

const noBtn = document.getElementById("noBtn");

const gif = document.getElementById("gif");

const question = document.getElementById("question");

const backBtn = document.getElementById("backBtn");

let noCount = 0;

const noGIFs = [

"images/please.gif.mp4",
"images/dontclick.gif.mp4",
"images/beg.gif.mp4",
"images/makemesad.gif.mp4",
"images/last.gif.mp4"

];

const noTexts = [

"Pleaseeeee ",
"Don't Click Nooo",
"Think again loveeee!!",
"You're making me saddd ",
"HeeHeee...Now you only have one CHOICE!"

];


yesBtn.addEventListener("click", () => {

    gif.src = "images/celebrate.gif.mp4";

    question.innerHTML = " Yayyyy! I Love you soooo much Babeeee ❤️ ";

    yesBtn.style.display = "none";

    noBtn.style.display = "none";

    backBtn.style.display = "inline-block";

    launchFlowers();

});

noBtn.addEventListener("click",()=>{

if(noCount<5){

gif.src=noGIFs[noCount];

question.innerHTML=noTexts[noCount];

const yesScale=

1+(noCount+1)*0.2;

const noScale=

1-(noCount+1)*0.15;

yesBtn.style.transform=

`scale(${yesScale})`;

noBtn.style.transform=

`scale(${Math.max(.2,noScale)})`;

}

noCount++;

if(noCount>=5){

noBtn.style.display="none";

yesBtn.style.transform="scale(2)";

yesBtn.innerHTML="YES ❤️";

}

});

function launchFlowers() {

    const emojis = [
        "🌷",
        "🌸",
        "🌺",
        "💖",
        "❤️",
        "✨"
    ];

    for (let i = 0; i < 120; i++) {

        setTimeout(() => {

            const flower = document.createElement("div");

            flower.className = "flower";

            flower.innerHTML =
                emojis[Math.floor(Math.random() * emojis.length)];

            flower.style.left = Math.random() * 100 + "vw";

            flower.style.top = "-50px";

            flower.style.fontSize =
                (Math.random() * 18 + 20) + "px";

            flower.style.animationDuration =
                (Math.random() * 4 + 4) + "s";

            flower.style.transform =
                `rotate(${Math.random() * 360}deg)`;

            document.body.appendChild(flower);

            flower.addEventListener("animationend", () => {
                flower.remove();
            });

        }, i * 80);

    }

}


// ============================
// PLAYFUL RUN AWAY
// ============================

const buttonArea = document.querySelector(".buttons");

buttonArea.addEventListener("mousemove", (e) => {

    if (noCount >= 5) return;

    const rect = noBtn.getBoundingClientRect();

    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const distance = Math.hypot(
        e.clientX - centerX,
        e.clientY - centerY
    );

    // Detect the mouse earlier
    if (distance < 180) {

        let currentLeft = parseFloat(noBtn.dataset.left || 0);
        let currentTop = parseFloat(noBtn.dataset.top || 0);

        // Bigger jumps
        const offsetX = (Math.random() * 140) - 70;
        const offsetY = (Math.random() * 100) - 50;

        currentLeft += offsetX;
        currentTop += offsetY;

        // Keep inside the play area
        currentLeft = Math.max(-120, Math.min(120, currentLeft));
        currentTop = Math.max(-60, Math.min(60, currentTop));

        noBtn.dataset.left = currentLeft;
        noBtn.dataset.top = currentTop;

        const scale = Math.max(0.4, 1 - noCount * 0.12);

        const rotate = (Math.random() * 30) - 15;

        noBtn.style.transform =
            `translate(${currentLeft}px, ${currentTop}px)
             scale(${scale})
             rotate(${rotate}deg)`;

    }

});