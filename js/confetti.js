// =============================
// confetti.js
// Animasi Confetti Birthday
// =============================

const canvas = document.getElementById("confettiCanvas");

let ctx;

if (canvas) {

    ctx = canvas.getContext("2d");

}

let confettiPieces = [];

let confettiRunning = false;


// =============================
// Resize Canvas
// =============================

function resizeCanvas(){

    if(!canvas) return;

    canvas.width = window.innerWidth;

    canvas.height = window.innerHeight;

}


window.addEventListener(
    "resize",
    resizeCanvas
);


resizeCanvas();


// =============================
// Buat Confetti
// =============================

function createConfetti(){

    confettiPieces = [];

    for(let i = 0; i < 120; i++){

        confettiPieces.push({

            x:
            Math.random() * canvas.width,

            y:
            Math.random() * -canvas.height,

            size:
            Math.random() * 8 + 5,

            speed:
            Math.random() * 3 + 2,

            angle:
            Math.random() * 360,

            rotation:
            Math.random() * 0.2 - 0.1

        });

    }

}


// =============================
// Animasi
// =============================

function animateConfetti(){

    if(!confettiRunning) return;

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );


    confettiPieces.forEach(piece=>{


        ctx.save();


        ctx.translate(
            piece.x,
            piece.y
        );


        ctx.rotate(
            piece.angle
        );


        ctx.fillStyle =
            "#ff7eb3";


        ctx.fillRect(
            -piece.size/2,
            -piece.size/2,
            piece.size,
            piece.size
        );


        ctx.restore();


        piece.y += piece.speed;

        piece.x += Math.sin(piece.angle) * 1.5;

        piece.angle += piece.rotation;



        if(piece.y > canvas.height){

            piece.y = -20;

            piece.x =
            Math.random() * canvas.width;

        }


    });


    requestAnimationFrame(
        animateConfetti
    );

}


// =============================
// Start Confetti
// Dipanggil dari script.js
// =============================

function startConfetti(){

    if(!canvas) return;


    createConfetti();


    confettiRunning = true;


    animateConfetti();


    setTimeout(()=>{

        stopConfetti();

    },7000);

}


// =============================
// Stop
// =============================

function stopConfetti(){

    confettiRunning = false;


    if(ctx){

        ctx.clearRect(
            0,
            0,
            canvas.width,
            canvas.height
        );

    }

}