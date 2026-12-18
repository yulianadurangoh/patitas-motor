import Catalogo from "./src/dominio/Catalogo.js";
import Editor from "./src/dominio/Editor.js";
import { registrarLlegada, atenderSiguiente, hayEnEspera } from "./src/dominio/Recepcion.js";
import { turnos, servicios } from "./src/datos.js";

const editor = new Editor();

console.log("1. Catálogo de servicios");
const catalogo = new Catalogo("Patitas");
for (const s of servicios) catalogo.agregar(s.padre, s.nombre, s);
catalogo.recorrer((nodo, nivel) => {
  console.log("  ".repeat(nivel) + nodo.nombre, nodo.hijos.estaVacia() ? nodo.precio : "");
});

console.log("\n2. Simulación de la mañana con urgencias");
let reloj = 0;
let siguiente = 0;
let orden = 1;
while (siguiente < turnos.length || hayEnEspera()) {
  while (siguiente < turnos.length) {
    const [h, m] = turnos[siguiente].hora.split(":");
    if (Number(h) * 60 + Number(m) > reloj) break;
    registrarLlegada(turnos[siguiente]);
    siguiente++;
  }
  const turno = atenderSiguiente();
  if (!turno) {
    const [h, m] = turnos[siguiente].hora.split(":");
    reloj = Number(h) * 60 + Number(m);
    continue;
  }
  const [h, m] = turno.hora.split(":");
  const espera = reloj - (Number(h) * 60 + Number(m));
  console.log(orden, turno.tipo, turno.mascota, turno.motivo, "inicio:", reloj, "espera:", espera);
  editor.agregar(turno.mascota, { motivo: turno.motivo, tipo: turno.tipo, inicio: reloj, espera });
  reloj += 20;
  orden++;
}

console.log("\n3. Corrección con deshacer y rehacer");
const control = { motivo: "Control posintoxicación", tipo: "General", inicio: reloj, espera: 0 };
editor.agregar("Kira", control);
console.log("Error: control de Luna registrado en Kira", editor.obtenerHistorial("Kira").aArreglo());
editor.deshacer();
console.log("Deshacer", editor.obtenerHistorial("Kira").aArreglo());
editor.rehacer();
console.log("Rehacer", editor.obtenerHistorial("Kira").aArreglo());
editor.deshacer();
editor.agregar("Luna", control);
console.log("Deshacer y registrar en Luna", editor.obtenerHistorial("Luna").aArreglo());

console.log("\n4. Historiales finales");
for (const mascota of editor.mascotas()) {
  console.log(mascota, editor.obtenerHistorial(mascota).aArreglo());
}

console.log("\n5. Búsqueda de servicios");
console.log(catalogo.consultar("Desparasitación"));
console.log(catalogo.consultar("Esterilización"));
console.log(catalogo.consultar("Baño"));
console.log(catalogo.consultar("Radiografía"));
