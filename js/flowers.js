// =============================
// flowers.js
// Animasi Buket Bunga
// =============================

const flowerBouquet = document.getElementById(
    "flowerBouquet"
);


// =============================
// Start Flowers
// Dipanggil dari script.js
// =============================

function startFlowers(){

    if(!flowerBouquet) return;


    const flowers =
    document.querySelectorAll(
        ".flower"
    );


    flowers.forEach((flower,index)=>{


        flower.style.opacity = "0";


        setTimeout(()=>{


            flower.style.opacity = "1";


            flower.classList.add(
                "pop"
            );


        }, index * 300);


    });


    createSparkles();

}



// =============================
// Efek Sparkle
// =============================

function createSparkles(){


    const container =
    document.createElement(
        "div"
    );


    container.className =
    "flower-sparkles";


    document.body.appendChild(
        container
    );


    for(let i = 0; i < 25; i++){


        const sparkle =
        document.createElement(
            "span"
        );


        sparkle.innerHTML =
        "✨";


        sparkle.style.position =
        "fixed";


        sparkle.style.left =
        Math.random()*100 + "%";


        sparkle.style.top =
        Math.random()*100 + "%";


        sparkle.style.fontSize =
        "20px";


        sparkle.style.animation =
        "fadeIn 1s ease";


        container.appendChild(
            sparkle
        );


        setTimeout(()=>{


            sparkle.remove();


        },2000);


    }


}


// =============================
// Klik Bunga
// =============================

if(flowerBouquet){


    const flowers =
    flowerBouquet.querySelectorAll(
        ".flower"
    );


    flowers.forEach(flower=>{


        flower.addEventListener(
            "click",
            ()=>{


                flower.classList.add(
                    "pop"
                );


                setTimeout(()=>{


                    flower.classList.remove(
                        "pop"
                    );


                },500);


            }
        );


    });


}