const numeroSecreto = Math.floor(Math.random() * 100) + 1;

function comprobar() {
    const inputNumero = document.getElementById("inputNumero");
    const mensaje = document.getElementById("mensaje");
    const adivinanza = parseInt(inputNumero.value);

    if (isNaN(adivinanza)) {
        mensaje.textContent = "Por favor, ingresa un número válido.";
        return;
    }

    if (adivinanza < 1 || adivinanza > 100) {
        mensaje.textContent = "El número debe estar entre 1 y 100.";
        return;
    }

    if (adivinanza === numeroSecreto) {
        mensaje.textContent = "¡Felicidades! Adivinaste el número.";
    } else if (adivinanza < numeroSecreto) {
        mensaje.textContent = "Demasiado bajo. Intenta de nuevo.";
    } else {
        mensaje.textContent = "Demasiado alto. Intenta de nuevo.";
    }
}
