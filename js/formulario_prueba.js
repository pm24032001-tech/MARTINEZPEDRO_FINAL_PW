// ==========================
// FORMULARIO INTERACTIVO RENOVADO
// ==========================
document.addEventListener('DOMContentLoaded', () => {

    const form = document.getElementById('pruebaForm');
    const resultado = document.getElementById('pruebaResult');

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const correo = document.getElementById('correo').value.trim();
        const pass = document.getElementById('pass').value.trim();

        // ==========================
        // VALIDACIONES GENERALES
        // ==========================
        if (!correo || !pass) {
            mostrarMensaje("⚠️ Por favor, completá todos los campos.", "red");
            return;
        }

        if (!validarCorreo(correo)) {
            mostrarMensaje("⚠️ El formato del correo no es válido.", "red");
            return;
        }

        // ==========================
        // MENSAJE DE ÉXITO
        // ==========================
        mostrarMensaje(
            `✔ Registro exitoso\n📧 Correo verificado: ${correo}\n🔐 Contraseña recibida correctamente.`,
            "green"
        );
    });

    // ==========================
    // FUNCIÓN: VALIDAR CORREO
    // ==========================
    function validarCorreo(email) {
        const patron = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return patron.test(email.toLowerCase());
    }

    // ==========================
    // FUNCIÓN: MOSTRAR MENSAJES
    // ==========================
    function mostrarMensaje(texto, color) {
        resultado.innerText = texto;
        resultado.style.color = color;
    }

});
