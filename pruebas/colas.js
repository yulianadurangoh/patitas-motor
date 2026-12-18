import Cola from "../src/estructuras/Cola.js";

const cola = new Cola();

console.log("desencolar vacía:", cola.desencolar(), "| frente:", cola.frente, "| final:", cola.final);

const turnos = [
  { mascota: "Lola", tutor: "Ana Pérez", horaLlegada: "08:00", motivo: "Vacunación anual" },
  { mascota: "Rocky", tutor: "Luis Gómez", horaLlegada: "08:15", motivo: "Control de peso" },
  { mascota: "Mina", tutor: "Sara Ruiz", horaLlegada: "08:30", motivo: "Limpieza dental" },
  { mascota: "Toby", tutor: "Carlos Díaz", horaLlegada: "08:45", motivo: "Herida en la pata" },
  { mascota: "Nala", tutor: "Marta Rojas", horaLlegada: "09:00", motivo: "Chequeo general" },
];

for (const t of turnos) {
  cola.encolar(t);
}
console.log("tamaño tras encolar 5:", cola.tamanio(), "| frente:", cola.verFrente().mascota);

for (let i = 0; i < 5; i++) {
  const t = cola.desencolar();
  console.log(`atendido ${i + 1}:`, t.mascota, "-", t.motivo, "| tamaño:", cola.tamanio());
}
console.log("tras vaciar -> frente:", cola.frente, "| final:", cola.final);

const N = 100000;
const datos = Array.from({ length: N }, (_, i) => ({ mascota: "M" + i, tutor: "T" + i, horaLlegada: "08:00", motivo: "Consulta" }));

function medir(nombre, encolar, desencolar) {
  let t0 = performance.now();
  for (let i = 0; i < N; i++) encolar(datos[i]);
  const tEnc = performance.now() - t0;
  t0 = performance.now();
  for (let i = 0; i < N; i++) desencolar();
  const tDes = performance.now() - t0;
  console.log(`${nombre}: encolar ${tEnc.toFixed(2)} ms | desencolar ${tDes.toFixed(2)} ms`);
}

const c = new Cola();
medir("Cola enlazada", (d) => c.encolar(d), () => c.desencolar());
const arr = [];
medir("Arreglo push/shift", (d) => arr.push(d), () => arr.shift());