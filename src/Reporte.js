import RegistroClinico from "./dominio/RegistroClinico.js";
import { atenciones } from "./datos.js";

const registro = new RegistroClinico();

for (const atencion of atenciones) {
  registro.registrarAtencion(atencion.mascota, {
    fecha: atencion.fecha, motivo: atencion.motivo, veterinario: atencion.veterinario, costo: atencion.costo
  });
}

for (const mascota of registro.mascotas()) {
  const historial = registro.obtenerHistorial(mascota);
  let total = 0;

  console.log(`=== ${mascota} ===`);
  historial.recorrer((a) => {
    total += a.costo;
    console.log(`  ${a.fecha} | ${a.motivo} | ${a.veterinario} | ${a.costo}`);
  });

  let ultimaVacuna = null;
  historial.buscar((a) => {
    if (a.motivo.includes("Vacunación")) ultimaVacuna = a;
    return false;
  });

  console.log(`Atenciones: ${historial.obtenerTamanio()}`);
  console.log(`Costo total: ${total}`);
  console.log(`Última vacunación: ${ultimaVacuna ? ultimaVacuna.fecha : "sin registro"}`);
  console.log("");
}
