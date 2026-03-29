const formulario = document.getElementById("contact-form");

if (formulario) {
  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const correo = document.getElementById("correo").value.trim();
    const asunto = document.getElementById("asunto").value.trim();
    const mensaje = document.getElementById("mensaje").value.trim();

    const cuerpoPlano = `Nombre: ${nombre}\nCorreo: ${correo}\n\nMensaje:\n${mensaje}`;
    const enlace = `mailto:contacto@huellavitalvet.com?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpoPlano)}`;

    window.location.href = enlace;
  });
}
