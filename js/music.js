// =============================
// music.js
// Playlist + Background Music
// =============================

const audioPlayer = document.getElementById("audioPlayer");

// HAPUS deklarasi bgMusic di sini
// const bgMusic = document.getElementById("bgMusic");

const playButtons = document.querySelectorAll(".playSong");

// =============================
// Background Music
// =============================

function playBackgroundMusic() {

    if (!bgMusic) return;

    bgMusic.volume = 0.3;

    bgMusic.play().catch(() => {
        console.log("Autoplay menunggu interaksi user");
    });

}

// =============================
// Playlist
// =============================

playButtons.forEach(button => {

    button.addEventListener("click", () => {

        const song = button.dataset.src;

        if (!audioPlayer) return;

        audioPlayer.src = song;

        audioPlayer.play();

        playButtons.forEach(btn => {
            btn.innerHTML = "▶ Play";
        });

        button.innerHTML = "⏸ Playing";

    });

});

// =============================
// Stop Button State
// =============================

if (audioPlayer) {

    audioPlayer.addEventListener("ended", () => {

        playButtons.forEach(btn => {
            btn.innerHTML = "▶ Play";
        });

    });

}

// =============================
// Volume Control
// =============================

if (typeof bgMusic !== "undefined" && bgMusic) {

    bgMusic.addEventListener("volumechange", () => {

        if (bgMusic.volume > 0.5) {
            bgMusic.volume = 0.5;
        }

    });

}

// =============================
// Mulai Musik Setelah Klik
// =============================

document.addEventListener("click", () => {

    if (typeof bgMusic !== "undefined" && bgMusic.paused) {

        playBackgroundMusic();

    }

}, {
    once: true
});