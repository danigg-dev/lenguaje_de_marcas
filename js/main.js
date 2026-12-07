// JavaScript de Baliza Naranja

// Número de productos en el carrito
var productos = 0;

// Se ejecuta al pulsar "Añadir al carrito"
function anadirAlCarrito() {
  productos = productos + 1;
  document.getElementById("contador").innerHTML = productos;
  alert("Producto añadido al carrito");
}

// Se ejecuta al pulsar "Suscribirme" en la newsletter
function suscribirse() {
  var correo = document.getElementById("correo").value;
  if (correo == "") {
    alert("Escribe tu correo");
  } else {
    alert("Gracias por suscribirte: " + correo);
  }
}

// Se ejecuta al pulsar "Enviar" en el formulario de contacto
function enviarFormulario() {
  var nombre = document.getElementById("nombre").value;
  if (nombre == "") {
    alert("Escribe tu nombre");
  } else {
    alert("Gracias " + nombre + ", hemos recibido tu mensaje");
  }
}
