// ==========================================
// MORCOS & ELARIA WEDDING
// FEBRUARY 27, 2027 - 6:00 PM EGYPT TIME
// ==========================================

// IMPORTANT:
// After deploying the Google Apps Script web app, paste its URL below.
// It must be the URL ending in /exec.
const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbyT-BocWyknta41jCpz8T4EeoTGfzR-n4wwCyhzJZo-RHmtSmkhiXAI-afrkRmVClaR/exec";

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

function revealMainWebsite() {
    if (invitationOpened) return;
    invitationOpened = true;
    clearTimeout(autoOpenTimer);

    if (envelopeScene) envelopeScene.classList.add("opening");
    if (openButton) openButton.classList.add("button-hidden");
    if (skipButton) skipButton.classList.add("button-hidden");

    const autoText = document.querySelector(".auto-open-text");
    if (autoText) autoText.classList.add("button-hidden");

    setTimeout(() => {
        intro.classList.add("intro-hidden");
        mainContent.classList.add("main-visible");
    }, 3500);

    setTimeout(() => {
        intro.style.display = "none";
    }, 5000);
}

openButton?.addEventListener("click", revealMainWebsite);

skipButton?.addEventListener("click", () => {
    if (invitationOpened) return;
    invitationOpened = true;
    clearTimeout(autoOpenTimer);
    intro.classList.add("intro-hidden");
    mainContent.classList.add("main-visible");
    setTimeout(() => {
        intro.style.display = "none";
    }, 1400);
});

autoOpenTimer = setTimeout(revealMainWebsite, 10000);

// ==========================================
// COUNTDOWN - EGYPT TIME UTC+02:00
// ==========================================

const weddingDate = new Date("2027-02-27T18:00:00+02:00").getTime();
const countdownEl = document.getElementById("countdown");

function updateCountdown() {
    if (!countdownEl) return;

    const distance = weddingDate - Date.now();

    if (distance <= 0) {
        countdownEl.textContent = "❤️ Today is our special day! ❤️";
        return;
    }

    const days = Math.floor(distance / 86400000);
    const hours = Math.floor((distance % 86400000) / 3600000);
    const minutes = Math.floor((distance % 3600000) / 60000);
    const seconds = Math.floor((distance % 60000) / 1000);

    countdownEl.innerHTML = `
        <div class="time-unit"><strong>${days}</strong><span>Days</span></div>
        <div class="time-unit"><strong>${hours}</strong><span>Hours</span></div>
        <div class="time-unit"><strong>${minutes}</strong><span>Minutes</span></div>
        <div class="time-unit"><strong>${seconds}</strong><span>Seconds</span></div>
    `;
}
updateCountdown();
setInterval(updateCountdown, 1000);

// ==========================================
// QR CODE POPUP
// ==========================================

const qrPopup = document.getElementById("qr-popup");

function openQR() {
    if (qrPopup) qrPopup.style.display = "flex";
}
function closeQR() {
    if (qrPopup) qrPopup.style.display = "none";
}

document.getElementById("openQrButton")?.addEventListener("click", openQR);
document.getElementById("closeQrButton")?.addEventListener("click", closeQR);

qrPopup?.addEventListener("click", (event) => {
    if (event.target === qrPopup) closeQR();
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeQR();
});

// ==========================================
// GOOGLE DRIVE GUEST FORM EMBED
// ==========================================

const guestFrame = document.getElementById("guestUploadFrame");
const setupNotice = document.getElementById("uploadSetupNotice");

if (
    APPS_SCRIPT_URL &&
    APPS_SCRIPT_URL.startsWith("https://script.google.com/") &&
    APPS_SCRIPT_URL.endsWith("/exec")
) {
    guestFrame.src = APPS_SCRIPT_URL;
    guestFrame.hidden = false;
    setupNotice.hidden = true;
} else {
    setupNotice.hidden = false;
}
