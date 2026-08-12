/* =========================
   INTRO
========================= */

const startButton = document.getElementById("startButton");
const intro = document.getElementById("intro");
const mainContent = document.getElementById("mainContent");

startButton.addEventListener("click", () => {

    intro.style.transition = "opacity 0.8s ease, transform 0.8s ease";

    intro.style.opacity = "0";

    intro.style.transform = "scale(1.05)";

    setTimeout(() => {

        intro.classList.add("hidden");

        mainContent.classList.remove("hidden");

        window.scrollTo({
            top: 0,
            behavior: "instant"
        });

    }, 800);

});


/* =========================
   FLOATING PARTICLES
========================= */

const particles = document.getElementById("particles");

const particleCharacters = [
    "♡",
    "♡",
    "✦",
    "✧",
    "💙",
    "💚"
];

function createParticle() {

    const particle = document.createElement("div");

    particle.classList.add("particle");

    particle.innerText =
        particleCharacters[
            Math.floor(
                Math.random() * particleCharacters.length
            )
        ];

    particle.style.left =
        Math.random() * 100 + "vw";

    particle.style.animationDuration =
        8 + Math.random() * 8 + "s";

    particle.style.fontSize =
        10 + Math.random() * 18 + "px";

    particle.style.animationDelay =
        Math.random() * 2 + "s";

    particles.appendChild(particle);

    setTimeout(() => {

        particle.remove();

    }, 18000);
}


/*
    Keep creating little floating
    hearts in the background.
*/

setInterval(createParticle, 700);


/* =========================
   HUG BUTTON
========================= */

const hugButton = document.getElementById("hugButton");
const hugMessage = document.getElementById("hugMessage");

hugButton.addEventListener("click", () => {

    hugMessage.classList.toggle("show");

    if (hugMessage.classList.contains("show")) {

        hugButton.innerText = "one more hug 🫂";

    } else {

        hugButton.innerText = "tap for a hug 🫂";

    }

});


/* =========================
   LOVE CARDS
========================= */

const cardStack = document.getElementById("cardStack");

const cards = [

    {
        icon: "UR BIG BIG BIG SMILE",
        title: "your smile which lights me up",
        text: "I genuinely think your smile could fix the worst day ever and make me smile at the lowest",
        color: "card-blue"
    },

    {
        icon: "🫶",
        title: "the way you care",
        text: "you care so so so much about me and i love that about you",
        color: "card-green"
    },

    {
        icon: "🎀",
        title: "your little things",
        text: "all the tiny things you probably don't even realize you do are some of my favorite things if i start  naming them then UMM",
        color: "card-mint"
    },

    {
        icon: "apki avaz",
        title: "your amazing comforting voice",
        text: "I could hear you talk about absolutely random ass shit and yap yap yap w you for hours",
        color: "card-blue"
    },

    {
        icon: "APKI SUNDARTA",
        title: "how beautiful you are",
        text: "i love how pretty you are from the inside and outside and how good you look",
        color: "card-green"
    },

];


let remainingCards = cards.length;


/*
    Create all cards.
*/

cards.forEach((card, index) => {

    const cardElement = document.createElement("div");

    cardElement.classList.add(
        "love-card",
        card.color
    );

    cardElement.innerHTML = `

        <div class="card-icon">
            ${card.icon}
        </div>

        <div class="card-title">
            ${card.title}
        </div>

        <div class="card-text">
            ${card.text}
        </div>

        <div class="card-tap">
            tap me ♡
        </div>

    `;

    cardStack.appendChild(cardElement);

});


/* =========================
   CARD FLICKING
========================= */

function flickCard(card) {

    /*
        Pick a random direction.
    */

    const directions = [
        "flick-left",
        "flick-right",
        "flick-up"
    ];

    const direction =
        directions[
            Math.floor(
                Math.random() * directions.length
            )
        ];


    /*
        Add the animation class.
    */

    card.classList.add(direction);


    /*
        Reduce counter.
    */

    remainingCards--;

    const counter =
        document.getElementById("cardsRemaining");

    if (remainingCards > 0) {

        counter.innerText =
            `${remainingCards} little reasons left 💙`;

    } else {

        counter.innerText =
            "you found them all 💙💚";

    }


    /*
        After the animation finishes,
        remove the card from the DOM.
    */

    setTimeout(() => {

        card.remove();

        /*
            If there are cards left,
            make the next card come forward.
        */

        updateCardStack();

        /*
            If this was the final card,
            reveal the final section.
        */

        if (remainingCards === 0) {

            setTimeout(() => {

                revealFinalSection();

            }, 500);

        }

    }, 700);

}


/* =========================
   CARD STACK UPDATE
========================= */

function updateCardStack() {

    const remaining =
        document.querySelectorAll(".love-card");

    remaining.forEach((card, index) => {

        /*
            Reset the transform
            according to its new position.
        */

        if (index === 0) {

            card.style.transform =
                "rotate(0deg) translateY(0) scale(1)";

        } else {

            const rotation =
                index % 2 === 0
                    ? -4
                    : 4;

            const translateY =
                index * 7;

            const scale =
                1 - index * 0.02;

            card.style.transform =
                `rotate(${rotation}deg)
                 translateY(${translateY}px)
                 scale(${scale})`;

        }

    });

}


/*
    Only the card currently on top
    should respond to clicks.
*/

cardStack.addEventListener("click", (event) => {

    const clickedCard =
        event.target.closest(".love-card");

    if (!clickedCard) return;


    /*
        Find the first card in the stack.
    */

    const topCard =
        cardStack.querySelector(".love-card");


    /*
        Don't allow clicking cards
        underneath the top card.
    */

    if (clickedCard !== topCard) return;


    flickCard(topCard);

});


/* =========================
   FINAL REVEAL
========================= */

function revealFinalSection() {

    const finalSection =
        document.getElementById("finalSection");

    /*
        Give the final section a little
        entrance animation.
    */

    finalSection.scrollIntoView({
        behavior: "smooth"
    });

    /*
        Celebration particles.
    */

    for (let i = 0; i < 35; i++) {

        setTimeout(() => {

            createCelebrationHeart();

        }, i * 80);

    }

}


/* =========================
   CELEBRATION HEARTS
========================= */

function createCelebrationHeart() {

    const heart =
        document.createElement("div");

    heart.innerText =
        Math.random() > 0.5
            ? "💙"
            : "💚";

    heart.style.position = "fixed";

    heart.style.left =
        Math.random() * 100 + "vw";

    heart.style.bottom =
        "-30px";

    heart.style.fontSize =
        15 + Math.random() * 25 + "px";

    heart.style.zIndex = "999";

    heart.style.pointerEvents = "none";

    heart.style.transition =
        "transform 3s ease, opacity 3s ease";

    document.body.appendChild(heart);


    /*
        Force browser to register
        the initial position.
    */

    requestAnimationFrame(() => {

        heart.style.transform =
            `translateY(-110vh)
             rotate(${Math.random() * 360}deg)`;

        heart.style.opacity = "0";

    });


    setTimeout(() => {

        heart.remove();

    }, 3200);

}


/* =========================
   MUSIC
========================= */

const music =
    document.getElementById("backgroundMusic");

const musicButton =
    document.getElementById("musicButton");

let musicPlaying = false;

musicButton.addEventListener("click", () => {

    if (!musicPlaying) {

        music.play()
            .then(() => {

                musicPlaying = true;

                musicButton.innerText = "🔊";

            })
            .catch(() => {

                alert(
                    "Add your music as assets/music.mp3 first 💙"
                );

            });

    } else {

        music.pause();

        musicPlaying = false;

        musicButton.innerText = "♫";

    }

});