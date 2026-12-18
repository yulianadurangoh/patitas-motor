import Nodo from "./estructuras/Nodo.js";

const lola = [
  { fecha: "02/02", motivo: "Vacunación anual", veterinario: "Dra. Ríos", costo: 85000 },
  { fecha: "15/03", motivo: "Control de peso", veterinario: "Dr. Gómez", costo: 40000 },
  { fecha: "20/05", motivo: "Limpieza dental", veterinario: "Dra. Ríos", costo: 150000 },
];

const n1 = new Nodo(lola[0]);
const n2 = new Nodo(lola[1]);
const n3 = new Nodo(lola[2]);

n1.siguiente = n2;
n2.siguiente = n3;

let cabeza = n1;
let costaTotal = 0;

while (cabeza) {
  console.log(cabeza.dato.motivo);
  costaTotal += cabeza.dato.costo;
  cabeza = cabeza.siguiente;
}

console.log("Costo total de las visitas: $" + costaTotal);