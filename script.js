const texto = `Querida Milena,

Ojalá el mundo se acabara mañana. Entonces podría tomar el próximo tren, llegar a tu puerta en Viena, y decir:

"Ven conmigo, Milena. Vamos a amarnos sin escrúpulos ni miedo ni restricciones. Porque el mundo se acaba mañana".

Tal vez no amemos irrazonablemente porque pensamos que tenemos tiempo, o tenemos que contar con el tiempo. Pero, ¿y si no tenemos tiempo? ¿O si el tiempo, tal y como lo conocemos, es irrelevante?

Ah, si el mundo se acabara mañana. Podríamos ayudarnos mucho unos a otros.`;

const frase = document.getElementById("frase");

const audio = document.getElementById("audio");

let i = 0;


// Espera un click para iniciar todo
document.body.addEventListener("click", iniciar, { once: true });

function iniciar(){

    audio.play();

    maquinaDeEscribir();
}


function maquinaDeEscribir(){

    if(i < texto.length){

        frase.innerHTML += texto.charAt(i);

        i++;

        // Scroll automático hacia abajo
        window.scrollTo({
            top: document.body.scrollHeight,
            behavior: "smooth"
        });

        setTimeout(maquinaDeEscribir, 55);
    }
}