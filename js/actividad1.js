let numeroSeleccionado = 0;
let elementoSeleccionado = null;

function seleccionarNumero(elemento, numero){

    document.querySelectorAll(".numero")
    .forEach(n => n.classList.remove("seleccionado"));

    elemento.classList.add("seleccionado");

    numeroSeleccionado = numero;
    elementoSeleccionado = elemento;

    // voz
    let voz = new SpeechSynthesisUtterance(numero);
    voz.lang = "es-ES";
    speechSynthesis.speak(voz);

    mostrarPinguinos();
}

function mostrarPinguinos(){

    if(!elementoSeleccionado) return;

    let contenedores = document.querySelectorAll(".contenedor-pinguinos");

    contenedores.forEach(c => c.innerHTML = "");

    let contenedor =
        elementoSeleccionado.parentElement.querySelector(".contenedor-pinguinos");

    for(let i = 0; i < numeroSeleccionado; i++){

        let img = document.createElement("img");

        img.src = "img/pinguino.png";

        img.classList.add("pinguino");

        contenedor.appendChild(img);
    }
}