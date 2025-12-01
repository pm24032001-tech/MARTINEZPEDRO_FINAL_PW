// ==========================
// CALCULADORA INTERACTIVA RENOVADA (con × y ÷)
// ==========================

// Función principal para validar y mostrar resultados
function procesarOperacion(tipo) {
    const n1 = parseFloat(document.getElementById('num1').value);
    const n2 = parseFloat(document.getElementById('num2').value);

    // Validación de campos
    if (isNaN(n1) || isNaN(n2)) {
        mostrarResultado("⚠️ Debe ingresar dos valores numéricos para continuar.", "red");
        return;
    }

    // Determinar operación
    let valorFinal;
    let simbolo;

    if (tipo === "suma") {
        valorFinal = n1 + n2;
        simbolo = "+";
    } else if (tipo === "resta") {
        valorFinal = n1 - n2;
        simbolo = "-";
    } else if (tipo === "multiplicacion") {
        valorFinal = n1 * n2;
        simbolo = "×";
    } else if (tipo === "division") {
        if (n2 === 0) {
            mostrarResultado("❌ Error: división por cero no permitida.", "orange");
            return;
        }
        valorFinal = n1 / n2;
        simbolo = "÷";
    } else {
        mostrarResultado("⚠️ Operación desconocida.", "red");
        return;
    }

    // Formatear resultado: si es entero lo mostramos tal cual, si no lo redondeamos a 6 decimales
    const resultadoFormateado = Number.isInteger(valorFinal) ? valorFinal : Number(valorFinal.toFixed(6));

    // Mostrar salida final
    mostrarResultado(
        `📘 Operación: ${n1} ${simbolo} ${n2}\n🔢 Resultado: ${resultadoFormateado}`,
        "green"
    );
}

// ==========================
// FUNCIONES PÚBLICAS (para botones)
// ==========================
function sumar() {
    procesarOperacion("suma");
}

function restar() {
    procesarOperacion("resta");
}

function multiplicar() {
    procesarOperacion("multiplicacion");
}

function dividir() {
    procesarOperacion("division");
}

// ==========================
// FUNCIÓN AUXILIAR
// ==========================
function mostrarResultado(texto, color) {
    const salida = document.getElementById('resultado');
    salida.innerText = texto;
    salida.style.color = color;
}
