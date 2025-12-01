// ==========================
// FORMULARIO DE MATRICULACIÓN REESTRUCTURADO
// ==========================
document.addEventListener('DOMContentLoaded', () => {

    const form = document.getElementById('matricForm');
    const resultado = document.getElementById('matricResult');

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const nombre = document.getElementById('nombre').value.trim();
        const apellido = document.getElementById('apellido').value.trim();
        const edad = parseInt(document.getElementById('edad').value);

        // ==========================
        // VALIDACIONES BÁSICAS
        // ==========================
        if (!nombre || !apellido || isNaN(edad)) {
            mostrarMensaje("⚠️ Por favor, completá todos los campos antes de continuar.", "red");
            return;
        }

        if (edad < 0) {
            mostrarMensaje("⚠️ La edad ingresada no es válida.", "red");
            return;
        }

        // ==========================
        // RESPUESTA SEGÚN EDAD
        // ==========================
        const aviso = edad >= 18
            ? "✔ Inscripción habilitada. Puede continuar con el proceso."
            : "⛔ No cumple con la edad mínima requerida para la matriculación.";

        const textoFinal = `👤 Estudiante: ${nombre} ${apellido}\n📌 Edad: ${edad} años\n${aviso}`;

        mostrarMensaje(textoFinal, edad >= 18 ? "green" : "orange");
    });

    // ==========================
    // FUNCIÓN PARA MOSTRAR MENSAJES
    // ==========================
    function mostrarMensaje(texto, color) {
        resultado.innerText = texto;
        resultado.style.color = color;
    }

});
