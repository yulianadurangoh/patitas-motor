import Cola from "../estructuras/Cola.js";

const urgencias = new Cola();
const general = new Cola();

function registrarLlegada(turno) {
  if (turno.tipo === "Urgencia") {
    urgencias.encolar(turno);
  } else {
    general.encolar(turno);
  }
}

function atenderSiguiente() {
  if (urgencias.tamanio() > 0) {
    return urgencias.desencolar();
  } else if (general.tamanio() > 0) {
    return general.desencolar();
  } else {
    return null;
  }
}

function hayEnEspera() {
  return urgencias.tamanio() > 0 || general.tamanio() > 0;
}

export { registrarLlegada, atenderSiguiente, hayEnEspera };
