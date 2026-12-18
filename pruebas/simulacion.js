import { registrarLlegada, atenderSiguiente, hayEnEspera } from "../src/dominio/Recepcion.js";
import { turnos } from "../src/datos.js";
import Editor from "../src/dominio/Editor.js";

const DURACION = 20;
const MASCOTA_CON_ERROR = "Simón";
const MASCOTA_EQUIVOCADA = "Max";

const editor = new Editor();
const reporte = [];

function formatoHora(minutos) {
  return `${Math.floor(minutos / 60)}:${String(minutos % 60).padStart(2, "0")}`;
}

function llamarSiguiente() {
  if (!hayEnEspera()) {
    console.log("Sala vacía: no hay turnos para llamar.");
    return null;
  }
  return atenderSiguiente();
}

function registrarEnHistorial(turno, inicio, fin, espera) {
  const atencion = {
    mascota: turno.mascota,
    motivo: turno.motivo,
    tipo: turno.tipo,
    inicio: formatoHora(inicio),
    fin: formatoHora(fin),
    espera,
  };

  if (turno.mascota !== MASCOTA_CON_ERROR) {
    editor.agregar(turno.mascota, atencion);
    return;
  }

  console.log(`\nError de recepción: atención de ${turno.mascota} registrada en ${MASCOTA_EQUIVOCADA}.`);
  editor.agregar(MASCOTA_EQUIVOCADA, atencion);
  if (atencion.mascota !== MASCOTA_EQUIVOCADA) {
    console.log(`Error detectado: ${turno.motivo} no corresponde a ${MASCOTA_EQUIVOCADA}. Se deshace.`);
    editor.deshacer();
    editor.agregar(turno.mascota, atencion);
    console.log(`Atención registrada correctamente en ${turno.mascota}.\n`);
  }
}

function simularRecepcion() {
  console.log("Simulación de recepción de turnos:");

  for (const turno of turnos) {
    console.log(`Llega ${turno.hora} - ${turno.tipo}: ${turno.mascota} (${turno.motivo})`);
  }

  console.log("\nLlamado con la sala vacía:");
  llamarSiguiente();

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

    const turnoAtendido = hayEnEspera() ? llamarSiguiente() : null;

    if (!turnoAtendido) {
      const [h, m] = turnos[siguiente].hora.split(":");
      reloj = Number(h) * 60 + Number(m);
      continue;
    }

    const [h, m] = turnoAtendido.hora.split(":");
    const espera = reloj - (Number(h) * 60 + Number(m));
    const fin = reloj + DURACION;

    console.log(
      `${formatoHora(reloj)}-${formatoHora(fin)} ` +
      `${turnoAtendido.tipo}: ${turnoAtendido.mascota} - ${turnoAtendido.motivo} ` +
      `(llegó ${turnoAtendido.hora}, esperó ${espera} min)`
    );

    registrarEnHistorial(turnoAtendido, reloj, fin, espera);
    reporte.push({
      orden: reporte.length + 1,
      mascota: turnoAtendido.mascota,
      tipo: turnoAtendido.tipo,
      llegada: turnoAtendido.hora,
      inicio: formatoHora(reloj),
      fin: formatoHora(fin),
      espera,
    });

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
  mostrarReporte();
  mostrarHistoriales();
}

function mostrarReporte() {
  console.log("\nReporte de atención:");
  console.log("Orden | Mascota | Tipo     | Llegada | Inicio | Fin   | Espera");
  for (const r of reporte) {
    console.log(
      `${String(r.orden).padEnd(5)} | ${r.mascota.padEnd(7)} | ${r.tipo.padEnd(8)} | ` +
      `${r.llegada.padEnd(7)} | ${r.inicio.padEnd(6)} | ${r.fin.padEnd(5)} | ${r.espera} min`
    );
  }
}

function mostrarHistoriales() {
  console.log("\nHistorial actualizado:");
  for (const mascota of editor.mascotas()) {
    console.log(`=== ${mascota} ===`);
    editor.obtenerHistorial(mascota).recorrer((a) => {
      console.log(`  ${a.inicio}-${a.fin} | ${a.tipo} | ${a.motivo} | espera ${a.espera} min`);
    });
  }
}

simularRecepcion();
