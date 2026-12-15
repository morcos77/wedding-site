
// =====================================
// WEDDING DATE
// =====================================

const weddingDate = new Date(2027, 1, 27, 11, 0, 0).getTime();


// =====================================
// ENVELOPE OPENING ANIMATION
// =====================================

const intro = document.getElementById("intro");
const envelopeScene = document.getElementById("envelopeScene");
const openButton = document.getElementById("openInvitation");
const skipButton = document.getElementById("skipIntro");
const mainContent = document.getElementById("mainContent");

let invitationOpened = false;

function openInvitation() {

    if (invitationOpened) return;

    invitationOpened = true;

    // Start envelope animation
    envelopeScene.classList.add("opening");

    openButton.classList.add("button-hidden");

    // Reveal the main page after the letter animation
    setTimeout(() => {
        intro.classList.add("intro-hidden");
        mainContent.classList.add("main-visible");
    }, 3800);

    // Remove intro completely
    setTimeout(() => {
        intro.style.display = "none";
    }, 5000);
}

openButton.addEventListener("click", openInvitation);
skipButton.addEventListener("click", () => {
    intro.classList.add("intro-hidden");
    mainContent.classList.add("main-visible");

    setTimeout(() => {
        intro.style.display = "none";
    }, 1200);

    invitationOpened = true;
});


// Automatically start the envelope animation shortly after loading
window.addEventListener("load", () => {

    setTimeout(() => {

        if (!invitationOpened) {
            openInvitation();
        }

    }, 1200);

});


// =====================================
// COUNTDOWN
// =====================================

function updateCountdown() {

    const now = new Date().getTime();
    const distance = weddingDate - now;

    const countdownEl = document.getElementById("countdown");

    if (!countdownEl) return;

    if (distance <= 0) {

        countdownEl.innerHTML = "❤️ Today is our special day! ❤️";
        return;

    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));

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


// =====================================
// QR CODE POPUP
// =====================================

function openQR() {

    document.getElementById("qr-popup").style.display = "flex";

}

function closeQR() {

    document.getElementById("qr-popup").style.display = "none";

}


// Close QR popup by clicking outside
document.getElementById("qr-popup").addEventListener("click", function(event) {

    if (event.target === this) {
        closeQR();
    }

});


// Close QR popup with ESC key
document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        closeQR();
    }

});
