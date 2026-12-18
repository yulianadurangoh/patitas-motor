import ListaEnlazada from "../src/estructuras/ListaEnlazada.js";

let lista = new ListaEnlazada();

console.log("La lista está vacía?", lista.estaVacia());

lista.agregarAlFinal({ fecha: "02/02", motivo: "Vacunación anual", veterinario: "Dra. Ríos", costo: 85000 });
lista.agregarAlFinal({ fecha: "15/03", motivo: "Control de peso", veterinario: "Dr. Gómez", costo: 40000 });
lista.agregarAlFinal({ fecha: "20/05", motivo: "Limpieza dental", veterinario: "Dra. Ríos", costo: 150000 });

lista.recorrer((dato) => {
  console.log(dato.motivo);
});

lista.agregarAlInicio({ fecha: "01/01", motivo: "Chequeo general", veterinario: "Dr. Pérez", costo: 60000 });

console.log("Lista completa:");
lista.recorrer((dato) => {
  console.log(dato.motivo);
});

console.log("Tamaño de la lista:", lista.obtenerTamanio());

const arreglo = lista.aArreglo();
console.log("Arreglo de datos:", arreglo);

const busqueda = lista.buscar((dato) => dato.motivo === "Control de peso")
console.log("Resultado de la búsqueda:", busqueda);

lista.insertarDespuesDe((dato) => dato.motivo === "Control de peso", { fecha: "30/06", motivo: "Vacunación adicional", veterinario: "Dra. Ríos", costo: 90000 });

console.log("Lista después de insertar después de 'Control de peso':");
lista.recorrer((dato) => {
  console.log(dato.motivo);
});
