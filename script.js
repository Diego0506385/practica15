
// Seleccionar los elementos del HTML
const campoActividad = document.getElementById("actividad");
const botonAgregar = document.getElementById("btnAgregar");
const listaPendientes = document.getElementById("listaPendientes");
const mensaje = document.getElementById("mensaje");

// Escuchar el evento clic del botón
botonAgregar.addEventListener("click", function() {

    // Obtener el texto del campo
    const actividad = campoActividad.value.trim();

    // Validar que el campo no esté vacío
    if (actividad === "") {
        mensaje.textContent = "Por favor, escribe una actividad.";
        return;
    }

    // Crear un nuevo elemento de lista
    const nuevoElemento = document.createElement("li");

    // Agregar el texto al nuevo elemento
    nuevoElemento.textContent = actividad;

    // Agregar una clase CSS
    nuevoElemento.classList.add("pendiente");

    // Agregar el elemento a la lista
    listaPendientes.append(nuevoElemento);

    // Limpiar el campo de texto
    campoActividad.value = "";

    // Limpiar el mensaje
    mensaje.textContent = "";

    // Colocar el cursor nuevamente en el campo
    campoActividad.focus();
});
