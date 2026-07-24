// =============================
// puzzle.js
// Mini Puzzle Birthday
// =============================

const puzzleBoard = document.getElementById("puzzle-board");

let puzzleSolved = false;


// Gambar puzzle (emoji fallback)
// Bisa diganti dengan gambar asli nanti

const puzzleItems = [
    "🌸",
    "💖",
    "🎂",
    "🎁",
    "🌷",
    "✨",
    "💕",
    "🎀",
    "🌹"
];


let currentPuzzle = [];


// =============================
// Acak Puzzle
// =============================

function shufflePuzzle(){

    do{

        currentPuzzle = [...puzzleItems];

        currentPuzzle.sort(() => Math.random() - 0.5);

    }while(currentPuzzle.join("") === puzzleItems.join(""));

}


// =============================
// Buat Puzzle
// =============================

function initPuzzle(){

    if(!puzzleBoard) return;

    puzzleSolved = false;

    shufflePuzzle();

    puzzleBoard.innerHTML = "";

    currentPuzzle.forEach((item,index)=>{

        const piece =
        document.createElement("div");

        piece.className =
        "puzzle-piece";

        piece.draggable = true;

        piece.dataset.index =
        index;

        piece.innerHTML =
        item;

        puzzleBoard.appendChild(piece);

    });

    enableDrag();

    // Cek apakah puzzle sudah benar
    checkPuzzle();

}


// =============================
// Drag & Drop
// =============================

let draggedPiece = null;


function enableDrag(){


    const pieces =
    document.querySelectorAll(
        ".puzzle-piece"
    );


    pieces.forEach(piece=>{


        piece.addEventListener(
            "dragstart",
            ()=>{

                draggedPiece = piece;

                piece.style.opacity =
                "0.5";

            }
        );


        piece.addEventListener(
            "dragend",
            ()=>{

                piece.style.opacity =
                "1";

            }
        );


        piece.addEventListener(
            "dragover",
            (e)=>{

                e.preventDefault();

            }
        );


        piece.addEventListener(
            "drop",
            ()=>{


                if(
                    draggedPiece &&
                    draggedPiece !== piece
                ){


                    swapPieces(
                        draggedPiece,
                        piece
                    );


                    checkPuzzle();

                }


            }
        );


    });


}


// =============================
// Tukar Posisi
// =============================

function swapPieces(a,b){

    const temp =
    a.innerHTML;


    a.innerHTML =
    b.innerHTML;


    b.innerHTML =
    temp;


}


// =============================
// Cek Puzzle
// =============================

function checkPuzzle(){


    const pieces =
    document.querySelectorAll(
        ".puzzle-piece"
    );


    let result = "";


    pieces.forEach(piece=>{

        result += piece.innerHTML;

    });



    const answer =
    puzzleItems.join("");



    if(result === answer){


        puzzleSolved = true;


        setTimeout(()=>{


            alert(
                "Puzzle selesai! 💖"
            );


        },300);


    }


}


// =============================
// Auto Init
// =============================

window.addEventListener(
    "load",
    ()=>{

        initPuzzle();

    }
);