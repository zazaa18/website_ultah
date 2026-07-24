// =============================
// script.js (Bagian 1)
// Loading → QR → PIN → Amplop
// =============================

const loading = document.getElementById("loading");
const qrPage = document.getElementById("qrPage");
const pinPage = document.getElementById("pinPage");
const envelopePage = document.getElementById("envelopePage");
const letterPage = document.getElementById("letterPage");
const galleryPage = document.getElementById("galleryPage");
const puzzlePage = document.getElementById("puzzlePage");
const flowerPage = document.getElementById("flowerPage");
const musicPage = document.getElementById("musicPage");
const endingPage = document.getElementById("endingPage");

const progressBar = document.getElementById("progress-bar");
const loadingText = document.getElementById("loading-text");

const btnQr = document.getElementById("btnQr");
const checkPin = document.getElementById("checkPin");
const pinInput = document.getElementById("pinInput");
const pinError = document.getElementById("pinError");

const envelope = document.getElementById("envelope");
const openEnvelope = document.getElementById("openEnvelope");

const nextGallery = document.getElementById("nextGallery");
const nextPuzzle = document.getElementById("nextPuzzle");
const finishPuzzle = document.getElementById("finishPuzzle");
const nextMusic = document.getElementById("nextMusic");
const toEnding = document.getElementById("toEnding");

const bgMusic = document.getElementById("bgMusic");

// =============================
// PIN
// =============================

const CORRECT_PIN = "181005";

// =============================
// Semua Halaman
// =============================

const pages = [
    loading,
    qrPage,
    pinPage,
    envelopePage,
    letterPage,
    galleryPage,
    puzzlePage,
    flowerPage,
    musicPage,
    endingPage
];

// =============================
// Ganti Halaman
// =============================

function showPage(page){

    pages.forEach(p=>{

        p.classList.remove("active");
        p.classList.add("hidden");

    });

    page.classList.remove("hidden");
    page.classList.add("active");
    page.classList.add("fade-in");

}

// =============================
// QR
// =============================

btnQr.addEventListener("click", () => {

    showPage(loading);

    let progress = 0;

    progressBar.style.width = "0%";
    loadingText.innerHTML = "Loading 0%";

    const loadingInterval = setInterval(() => {

        progress++;

        progressBar.style.width = progress + "%";
        loadingText.innerHTML = "Loading " + progress + "%";

        if (progress >= 100) {

            clearInterval(loadingInterval);

            setTimeout(() => {

                showPage(pinPage);

            }, 500);

        }

    }, 30);

});

// =============================
// Loading
// =============================

let progress = 0;

const loadingInterval = setInterval(()=>{

    progress++;

    progressBar.style.width = progress + "%";

    loadingText.innerHTML = "Loading " + progress + "%";

    if(progress >= 100){

        clearInterval(loadingInterval);

        setTimeout(()=>{

            showPage(qrPage);

        },500);

    }

},30);

// =============================
// PIN
// =============================

checkPin.addEventListener("click",()=>{

    const pin = pinInput.value.trim();

    if(pin === CORRECT_PIN){

        pinError.innerHTML = "";

        bgMusic.volume = 0.3;

        bgMusic.play().catch(()=>{});

        showPage(envelopePage);

    }else{

        pinError.innerHTML = "PIN salah 💔";

        pinInput.classList.add("shake");

        setTimeout(()=>{

            pinInput.classList.remove("shake");

        },500);

    }

});

// Enter Keyboard

pinInput.addEventListener("keypress",(e)=>{

    if(e.key==="Enter"){

        checkPin.click();

    }

});

// =============================
// Amplop
// =============================

openEnvelope.addEventListener("click",()=>{

    envelope.classList.add("open");

    setTimeout(()=>{

        showPage(letterPage);

        if(typeof startConfetti==="function"){

            startConfetti();

        }

    },1800);

});
// =============================
// script.js (Bagian 2)
// Surat → Gallery → Puzzle
// Tempel di bawah Bagian 1
// =============================

// =============================
// Surat → Gallery
// =============================

nextGallery.addEventListener("click", () => {

    showPage(galleryPage);

});

// =============================
// Gallery → Puzzle
// =============================

nextPuzzle.addEventListener("click", () => {

    showPage(puzzlePage);

    // Jika puzzle.js memiliki fungsi initPuzzle()
    if (typeof initPuzzle === "function") {
        initPuzzle();
    }

});

// =============================
// Puzzle Selesai
// =============================

finishPuzzle.addEventListener("click", () => {

    // Jika puzzle.js memiliki validasi selesai
    if (typeof puzzleSolved !== "undefined") {

        if (!puzzleSolved) {

            alert("Susun puzzle terlebih dahulu 😊");
            return;

        }

    }

    showPage(flowerPage);

    if (typeof startFlowers === "function") {

        startFlowers();

    }

});

// =============================
// Buket → Playlist
// =============================

nextMusic.addEventListener("click", () => {

    showPage(musicPage);

});

// =============================
// Playlist → Ending
// =============================

toEnding.addEventListener("click", () => {

    showPage(endingPage);

    if (typeof startConfetti === "function") {

        startConfetti();

    }

});
// =============================
// script.js (Bagian 3)
// Hearts & Helper
// =============================

const heartsContainer = document.getElementById("hearts-container");

// =============================
// Floating Hearts
// =============================

function createHeart() {

    if (!heartsContainer) return;

    const heart = document.createElement("div");

    heart.className = "heart";

    const emojis = ["💖","💕","💗","💓","💞","🌸"];

    heart.innerHTML = emojis[
        Math.floor(Math.random() * emojis.length)
    ];

    heart.style.left = Math.random() * 100 + "%";

    heart.style.fontSize =
        (18 + Math.random() * 18) + "px";

    heart.style.animationDuration =
        (6 + Math.random() * 4) + "s";

    heartsContainer.appendChild(heart);

    setTimeout(() => {

        heart.remove();

    }, 10000);

}

// =============================
// Jalankan Hearts
// =============================

setInterval(createHeart, 700);

// =============================
// Efek Klik
// =============================

document.querySelectorAll("button").forEach(btn => {

    btn.addEventListener("click", () => {

        btn.classList.add("pop");

        setTimeout(() => {

            btn.classList.remove("pop");

        }, 400);

    });

});

// =============================
// Fade Semua Gambar Gallery
// =============================

document.querySelectorAll(".gallery img").forEach(img => {

    img.addEventListener("click", () => {

        img.classList.add("pop");

        setTimeout(() => {

            img.classList.remove("pop");

        }, 400);

    });

});

// =============================
// Auto Play Music (Jika Diizinkan)
// =============================

window.addEventListener("click", () => {

    if (bgMusic.paused) {

        bgMusic.play().catch(() => {});

    }

}, { once: true });

// =============================
// Init
// =============================

window.addEventListener("load", () => {

    showPage(qrPage);

});