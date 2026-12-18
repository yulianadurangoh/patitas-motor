import { registrarLlegada, atenderSiguiente, hayEnEspera } from "../src/recepcion.js";
import { turnos } from "../src/datos.js";

const DURACION = 20;

function simularRecepcion() {
  console.log("Simulación de recepción de turnos:");

  for (const turno of turnos) {
    console.log(`Llega ${turno.hora} - ${turno.tipo}: ${turno.mascota} (${turno.motivo})`);
  }

  console.log("\nAtendiendo turnos:");

  let reloj = 0;
  let siguiente = 0;
  let sumaUrgencias = 0, cantUrgencias = 0;
  let sumaGenerales = 0, cantGenerales = 0;

  while (siguiente < turnos.length || hayEnEspera()) {
    while (siguiente < turnos.length) {
      const [h, m] = turnos[siguiente].hora.split(":");
      if (Number(h) * 60 + Number(m) > reloj) break;
      registrarLlegada(turnos[siguiente]);
      siguiente++;
    }

    const turnoAtendido = atenderSiguiente();

    if (!turnoAtendido) {
      const [h, m] = turnos[siguiente].hora.split(":");
      reloj = Number(h) * 60 + Number(m);
      continue;
    }

    const [h, m] = turnoAtendido.hora.split(":");
    const espera = reloj - (Number(h) * 60 + Number(m));
    const fin = reloj + DURACION;

    console.log(
      `${Math.floor(reloj / 60)}:${String(reloj % 60).padStart(2, "0")}-` +
      `${Math.floor(fin / 60)}:${String(fin % 60).padStart(2, "0")} ` +
      `${turnoAtendido.tipo}: ${turnoAtendido.mascota} - ${turnoAtendido.motivo} ` +
      `(llegó ${turnoAtendido.hora}, esperó ${espera} min)`
    );

    if (turnoAtendido.tipo === "Urgencia") {
      sumaUrgencias += espera;
      cantUrgencias++;
    } else {
      sumaGenerales += espera;
      cantGenerales++;
    }

    reloj = fin;
  }

  console.log("Todos los turnos han sido atendidos.");
  console.log(`Espera promedio urgencias: ${(sumaUrgencias / cantUrgencias).toFixed(1)} min`);
  console.log(`Espera promedio generales: ${(sumaGenerales / cantGenerales).toFixed(1)} min`);
}

simularRecepcion();
