let contador = 0;
const contadorInicial = 0;


const contadorEl = document.getElementById("contador");
const errorEl = document.getElementById("error");

const incrementar = document.getElementById("incrementar");
const decrementar = document.getElementById("decrementar");
const reiniciar = document.getElementById("reiniciar");

let errorTimeoutId = null;

function render() {
    contadorEl.textContent = String(contador);
}

function mostrarErrorTemporal(mensaje) {
    errorEl.textContent = mensaje;

    if (errorTimeoutId !== null) {
        clearTimeout(errorTimeoutId);
    }

    errorTimeoutId = setTimeout(function () {
        errorEl.textContent = "";
        errorTimeoutId = null;
    }, 1000);
}
    incrementar.addEventListener("click", function () {
        contador++;

        render();

        if (contador > 10) {
            alert("¡Aviso! El contador ha superado 10.");
        }
    });

    decrementar.addEventListener("click", function () {
        if (contador === 0) {
            mostrarErrorTemporal("No puedes bajar de 0.")
            return;
        }
        contador--;
        render();
    });

    reiniciar.addEventListener("click", function () {
        contador = contadorInicial;
        render();
        errorEl.textContent = "";
        if (errorTimeoutId !== null) {
            clearTimeout(errorTimeoutId);
            errorTimeoutId = null;
        }
    });
    render();