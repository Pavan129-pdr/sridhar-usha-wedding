
// =====================================
// 1. WEDDING COUNTDOWN TIMER
// =====================================

const weddingDate = new Date(
    "December 19, 2026 06:30:00"
).getTime();

function updateCountdown() {

    const now = new Date().getTime();
    const difference = weddingDate - now;

    if (difference <= 0) {

        document.getElementById("days").textContent = "00";
        document.getElementById("hours").textContent = "00";
        document.getElementById("minutes").textContent = "00";
        document.getElementById("seconds").textContent = "00";

        document.getElementById("countMessage").textContent =
            "Today is our special day! ❤️";

        return;
    }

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

    document.getElementById("days").textContent = days;
    document.getElementById("hours").textContent = hours;
    document.getElementById("minutes").textContent = minutes;
    document.getElementById("seconds").textContent = seconds;
}

updateCountdown();

setInterval(updateCountdown, 1000);


// =====================================
// 2. BACKGROUND WEDDING MUSIC
// =====================================

const music = document.getElementById("weddingMusic");
const musicButton = document.getElementById("musicButton");

musicButton.addEventListener("click", async function() {

    if (music.paused) {

        try {
            await music.play();

            musicButton.textContent = "♫ Pause Music";
            musicButton.setAttribute("aria-label", "Pause background music");

        } catch (error) {

            musicButton.textContent = "Music unavailable";
            console.log("Unable to play music:", error);

        }

    } else {

        music.pause();

        musicButton.textContent = "♫ Play Music";
        musicButton.setAttribute("aria-label", "Play background music");
    }

});


// =====================================
// 3. RSVP FORM
// =====================================


// ======================================
// RSVP - GOOGLE SHEETS CONNECTION
// ======================================

const weddingScriptURL =
    "https://script.google.com/macros/s/AKfycbzsKYidsZ190AUZmRz0lF1jsbMjPaawC5U9dmbjll0IvvDISeIA7KmPqFpjNV0EW-P0/exec";

const weddingForm = document.getElementById("rsvpForm");
const weddingMessage = document.getElementById("rsvpMessage");
const attendanceField = document.getElementById("attendance");
const guestCountField = document.getElementById("guests");

// Automatically update guest count

attendanceField.addEventListener("change", function () {

    if (this.value === "Sorry, I cannot attend") {

        guestCountField.min = 0;
        guestCountField.value = 0;
        guestCountField.disabled = true;

    } else {

        guestCountField.disabled = false;
        guestCountField.min = 1;
        guestCountField.value = 1;

    }

});


// Submit RSVP to Google Sheets

weddingForm.addEventListener("submit", async function (e) {

    e.preventDefault();

    const submitButton = weddingForm.querySelector(
        'button[type="submit"]'
    );

    submitButton.disabled = true;
    submitButton.innerHTML = "SUBMITTING...";

    weddingMessage.textContent = "Please wait...";
    weddingMessage.style.color = "#b18a43";

    const formData = new URLSearchParams();

    formData.append(
        "guestName",
        document.getElementById("guestName").value.trim()
    );

    formData.append(
        "guestEmail",
        document.getElementById("guestEmail").value.trim()
    );

    formData.append(
        "attendance",
        attendanceField.value
    );

    formData.append(
        "guests",
        guestCountField.value
    );

    formData.append(
        "guestMessage",
        document.getElementById("guestMessage").value.trim()
    );

    try {

        const response = await fetch(weddingScriptURL, {
            method: "POST",
            body: formData
        });

        if (!response.ok) {
            throw new Error("Request failed");
        }

        const result = await response.json();

        if (result.status !== "success") {
            throw new Error("Unable to save RSVP");
        }

        weddingMessage.innerHTML =
            "✓ Thank you! Your RSVP has been received.";

        weddingMessage.style.color = "#287a46";

        weddingForm.reset();

        guestCountField.disabled = false;
        guestCountField.min = 1;
        guestCountField.value = 1;

        showWeddingThankYou();

    } catch (error) {

        weddingMessage.textContent =
            "Unable to confirm your RSVP. Please contact the hosts.";

        weddingMessage.style.color = "#b32626";

        console.error(error);

    } finally {

        submitButton.disabled = false;
        submitButton.innerHTML = "SUBMIT RSVP";

    }

});


// Luxury Thank You Popup

function showWeddingThankYou() {

    const popup = document.createElement("div");

    popup.className = "rsvp-success-overlay";

    popup.innerHTML = `
        <div class="rsvp-success-card">

            <div class="success-heart">♡</div>

            <p class="success-label">
                WITH LOVE & GRATITUDE
            </p>

            <h2>Thank You!</h2>

            <div class="success-ornament">
                ✦ ❀ ✦
            </div>

            <p>
                Your response has been received.
                Thank you for being a part of our
                beautiful journey.
            </p>

            <h3>Sridhar &amp; Usha</h3>

            <button class="rsvp-close-btn">
                CLOSE
            </button>

        </div>
    `;

    document.body.appendChild(popup);

    popup.querySelector(".rsvp-close-btn")
        .addEventListener("click", function () {
            popup.remove();
        });

}



// =====================================
// 4. SMOOTH SCROLL
// =====================================

document.querySelectorAll('a[href^="#"]').forEach(function(link) {

    link.addEventListener("click", function(event) {

        const target = document.querySelector(
            this.getAttribute("href")
        );

        if (target) {

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});

// Romantic Wedding Name Animation

const loveNames = document.getElementById("coupleNames");
const lovePopup = document.getElementById("lovePopup");

let loveAnimationRunning = false;

function showLoveEffect() {

    if (loveAnimationRunning) return;

    loveAnimationRunning = true;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    // Heartbeat effect

    loveNames.classList.add("heartbeat");

    const rect = loveNames.getBoundingClientRect();

    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const symbols = ["♥", "♡", "✦", "✧"];

    const colors = [
        "#d4af37",
        "#ff6685",
        "#ffb6c1",
        "#ffe6a7",
        "#ffffff",
        "#c62d52"
    ];

    // Create 60 floating hearts and sparkles

    if (!reducedMotion) {

        for (let i = 0; i < 60; i++) {

            const particle = document.createElement("span");

            particle.className = "love-particle";

            particle.textContent =
                symbols[Math.floor(Math.random() * symbols.length)];

            particle.style.color =
                colors[Math.floor(Math.random() * colors.length)];

            particle.style.left = centerX + "px";
            particle.style.top = centerY + "px";

            particle.style.fontSize =
                (15 + Math.random() * 35) + "px";

            particle.style.setProperty(
                "--x",
                (Math.random() - 0.5) * window.innerWidth + "px"
            );

            particle.style.setProperty(
                "--y",
                (Math.random() - 0.5) * window.innerHeight + "px"
            );

            particle.style.setProperty(
                "--rotation",
                (Math.random() * 360) + "deg"
            );

            document.body.appendChild(particle);

            setTimeout(() => {
                particle.remove();
            }, 2500);
        }
    }

    // Display romantic popup

    setTimeout(() => {
        lovePopup.classList.add("show");
    }, 700);

    // Remove heartbeat

    setTimeout(() => {
        loveNames.classList.remove("heartbeat");
    }, 850);

    // Automatically close popup

    setTimeout(() => {
        lovePopup.classList.remove("show");
        loveAnimationRunning = false;
    }, 4000);
}

// Click event

if (loveNames && lovePopup) {

    loveNames.addEventListener("click", showLoveEffect);

    // Keyboard accessibility

    loveNames.addEventListener("keydown", function (event) {

        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            showLoveEffect();
        }

    });

    // Close popup when clicked

    lovePopup.addEventListener("click", function () {
        lovePopup.classList.remove("show");
    });
}
