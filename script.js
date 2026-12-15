
// ==========================================
// MORCOS & ELARIA WEDDING
// FEBRUARY 27, 2027 - 6:00 PM EGYPT TIME
// ==========================================


// ==========================================
// ENVELOPE OPENING
// ==========================================

const intro = document.getElementById("intro");
const envelopeScene = document.getElementById("envelopeScene");

const openButton = document.getElementById("openInvitation");
const skipButton = document.getElementById("skipIntro");

const mainContent = document.getElementById("mainContent");

let invitationOpened = false;
let autoOpenTimer;


// OPEN INVITATION

function openInvitation() {

    if (invitationOpened) return;

    invitationOpened = true;

    clearTimeout(autoOpenTimer);

    envelopeScene.classList.add("opening");

    openButton.classList.add("button-hidden");
    skipButton.classList.add("button-hidden");

    document.querySelector(".auto-open-text")
        .classList.add("button-hidden");

    // Show main website after envelope animation

    setTimeout(() => {

        intro.classList.add("intro-hidden");
        mainContent.classList.add("main-visible");

    }, 3500);

    // Remove intro completely

    setTimeout(() => {

        intro.style.display = "none";

    }, 5000);

}


// MANUAL OPENING

openButton.addEventListener("click", openInvitation);


// SKIP INTRO

skipButton.addEventListener("click", () => {

    if (invitationOpened) return;

    invitationOpened = true;

    clearTimeout(autoOpenTimer);

    intro.classList.add("intro-hidden");
    mainContent.classList.add("main-visible");

    setTimeout(() => {

        intro.style.display = "none";

    }, 1400);

});


// AUTOMATIC OPENING AFTER 10 SECONDS

autoOpenTimer = setTimeout(() => {

    openInvitation();

}, 10000);


// ==========================================
// COUNTDOWN
// EGYPT TIME: UTC+02:00
// ==========================================

const weddingDate = new Date(
    "2027-02-27T18:00:00+02:00"
).getTime();


function updateCountdown() {

    const now = Date.now();

    const distance = weddingDate - now;

    const countdownEl = document.getElementById("countdown");

    if (!countdownEl) return;


    if (distance <= 0) {

        countdownEl.innerHTML =
            "❤️ Today is our special day! ❤️";

        return;

    }


    const days = Math.floor(
        distance / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24)) /
        (1000 * 60 * 60)
    );

    const minutes = Math.floor(
        (distance % (1000 * 60 * 60)) /
        (1000 * 60)
    );

    const seconds = Math.floor(
        (distance % (1000 * 60)) / 1000
    );


    countdownEl.innerHTML = `

        <div class="time-unit">
            <strong>${days}</strong>
            <span>Days</span>
        </div>

        <div class="time-unit">
            <strong>${hours}</strong>
            <span>Hours</span>
        </div>

        <div class="time-unit">
            <strong>${minutes}</strong>
            <span>Minutes</span>
        </div>

        <div class="time-unit">
            <strong>${seconds}</strong>
            <span>Seconds</span>
        </div>

    `;

}


updateCountdown();

setInterval(updateCountdown, 1000);


// ==========================================
// QR CODE
// ==========================================

function openQR() {

    document.getElementById("qr-popup").style.display = "flex";

}


function closeQR() {

    document.getElementById("qr-popup").style.display = "none";

}


// CLOSE QR BY CLICKING OUTSIDE

document.getElementById("qr-popup").addEventListener(
    "click",
    function(event) {

        if (event.target === this) {

            closeQR();

        }

    }
);


// CLOSE QR WITH ESC KEY

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        closeQR();

    }

});

