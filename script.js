// Variable para contar las respuestas correctas
let respuestasCorrectas = 0;

// Función cuando el usuario responde "Sí"
function respuestaCorrecta() {

    let mensaje = "¡Correcto! La Inteligencia Artificial puede ayudar en la educación.";

    document.getElementById("resultado").innerHTML = "✅ " + mensaje;

    respuestasCorrectas++;

    console.log("Respuestas correctas: " + respuestasCorrectas);

}

// Función cuando el usuario responde "No"
function respuestaIncorrecta() {

    let mensaje = "Respuesta incorrecta. La IA sí puede ayudar en la educación.";

    document.getElementById("resultado").innerHTML = "❌ " + mensaje;

}

// Ejemplo de estructura condicional
if (respuestasCorrectas > 0) {

    console.log("El usuario ya respondió correctamente.");

} else {

    console.log("Todavía no hay respuestas correctas.");

}

// Ejemplo de estructura repetitiva
for (let i = 1; i <= 4; i++) {

    console.log("Tecnología " + i);

}
