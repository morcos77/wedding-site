
// ==========================================
// WEDDING DATE - FEBRUARY 27, 2027 AT 6 PM
// ==========================================

const weddingDate = new Date(2027, 1, 27, 18, 0, 0).getTime();


// ==========================================
// INTRO AND ENVELOPE
// ==========================================

const intro = document.getElementById("intro");
const envelopeScene = document.getElementById("envelopeScene");

const openButton = document.getElementById("openInvitation");
const skipButton = document.getElementById("skipIntro");

const mainContent = document.getElementById("mainContent");

let invitationOpened = false;
let autoOpenTimer;


// Open the invitation

function openInvitation() {

    if (invitationOpened) return;

    invitationOpened = true;

    // Cancel automatic opening if the guest clicks manually
    clearTimeout(autoOpenTimer);

    // Start envelope animation
    envelopeScene.classList.add("opening");

    openButton.classList.add("button-hidden");
    skipButton.classList.add("button-hidden");

    document.querySelector(".auto-open-text").classList.add("button-hidden");

    // Show main website after the letter animation
    setTimeout(() => {

        intro.classList.add("intro-hidden");
        mainContent.classList.add("main-visible");

    }, 4200);

    // Completely remove intro
    setTimeout(() => {

        intro.style.display = "none";

    }, 5500);

}


// Manual opening

openButton.addEventListener("click", openInvitation);


// Skip animation

skipButton.addEventListener("click", () => {

    if (invitationOpened) return;

    invitationOpened = true;

    clearTimeout(autoOpenTimer);

    intro.classList.add("intro-hidden");
    mainContent.classList.add("main-visible");

    setTimeout(() => {

        intro.style.display = "none";

    }, 1300);

});


// Automatic opening after 10 seconds

window.addEventListener("load", () => {

    autoOpenTimer = setTimeout(() => {

        openInvitation();

    }, 10000);

});


// ==========================================
// COUNTDOWN
// ==========================================

function updateCountdown() {

    const now = new Date().getTime();
    const distance = weddingDate - now;

    const countdownEl = document.getElementById("countdown");

    if (!countdownEl) return;

    if (distance <= 0) {

        countdownEl.innerHTML = "❤️ Today is our special day! ❤️";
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


// Close by clicking outside

document.getElementById("qr-popup").addEventListener("click", function(event) {

    if (event.target === this) {
        closeQR();
    }

});


// Close using ESC

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        closeQR();
    }

});
