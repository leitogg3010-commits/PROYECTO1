// Declaramos las variables
let tesoro = Math.floor(Math.random() * 9);
let intentos = 3;

// Se crea la función para identificar una celda
function verificar(posicion) {
    let celdas = document.getElementsByClassName("cell");

    // Evita seguir jugando si ya terminó
    if (intentos === 0) return;

    // Evita repetir clic en la misma celda
    if (celdas[posicion].style.pointerEvents === "none") return;

    // Se descuenta intento de 1 en 1, hasta llegar a 0
    intentos--;

    // Se compara la posición del clic con la del tesoro
    if (posicion === tesoro) {
        celdas[posicion].style.backgroundColor = "gold";
        celdas[posicion].textContent = "💎";
        document.getElementById("mensaje").textContent = "¡Felicidades encontraste el tesoro!";
        desactivarTodo();
    } else {
        celdas[posicion].style.backgroundColor = "gray";
        celdas[posicion].textContent = "❌";
        celdas[posicion].style.pointerEvents = "none";

        if (intentos === 0) {
            document.getElementById("mensaje").textContent = "¡Uy! Lo siento perdiste";
            mostrarTesoro();
            desactivarTodo();
        } else {
            document.getElementById("mensaje").textContent = 
                "Sigue buscando... Intentos restantes: " + intentos;
        }
    }
}

// Muestra la celda que contenía el tesoro al perder
function mostrarTesoro() {
    let celdas = document.getElementsByClassName("cell");
    celdas[tesoro].textContent = "💎";
    celdas[tesoro].style.backgroundColor = "gold";
}

// Recarga la página para reiniciar el juego
function reiniciarJuego() {
    location.reload();
}

// Se llama a la celda que contiene el tesoro y se muestra el elemento gráfico
function mostrarTesoro() {
    let celdas = document.getElementsByClassName("cell");
    celdas[tesoro].textContent = "💎";
    celdas[tesoro].style.backgroundColor = "gold";
}

// Se recarga la página para reiniciar el juego
function reiniciarJuego() {
    location.reload();
}