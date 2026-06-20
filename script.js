function calcularPrecio(precioUnitario, cantidad) {
  const total = precioUnitario * cantidad;
  return total;
}

/* function puedeReservar(cantidad) {
  return cantidad <= 2;
} */

function puedeReservar(tazasDisponibles) {
  return tazasDisponibles > 0;
}

/* function canReserve(quantity) {
    if (quantity <= 2) {
        return true;
    } else {

        return false;

    }
} */

/* const botonReservar = document.querySelector("#boton-reservar");

botonReservar.addEventListener("click", function() {
  console.log("El usuario hizo clic");
});
 */

const botonReservar = document.querySelector("#boton-reservar");
const contadorTazas = document.querySelector("#contador-tazas");

botonReservar.addEventListener("click", function() {
  const tazasActuales = Number(contadorTazas.textContent);

  if (puedeReservar(tazasActuales)) {
    contadorTazas.textContent = tazasActuales - 1;
    //botonReservar.textContent = "Reserva Registrada";
    console.log("Reserva Registrada");
  } else {
    botonReservar.textContent = "Sin cupos";
    console.log("No hay tazas disponibles");
    botonReservar.disabled = true;
  }
});
