import ListaEnlazada from "../src/estructuras/ListaEnlazada.js";
import { atenciones } from "../src/datos.js";

const mascotas = ["Lola", "Toby", "Mía"];

for (const nombre of mascotas) {
  const lista = new ListaEnlazada();
  for (const atencion of atenciones) {
    if (atencion.mascota.startsWith(nombre)) lista.agregarAlFinal(atencion);
  }

  let tamanio = 0;
  let costo = 0;
  lista.recorrer((atencion) => {
    tamanio++;
    costo += atencion.costo;
  });

  const condicion = (atencion) => atencion.costo >= 100000;

  console.log(nombre);
  console.log("tamaño:", lista.tamanioRecursivo(), tamanio);
  console.log("costo:", lista.costoTotalRecursivo(), costo);
  console.log("buscar:", lista.buscarRecursivo(condicion) === lista.buscar(condicion));
  console.log("al revés:");
  lista.imprimirAlReves();
}

const grande = new ListaEnlazada();
for (let i = 0; i < 100000; i++) {
  grande.agregarAlFinal({ motivo: "Control " + i, costo: 1000 });
}

let conteo = 0;
grande.recorrer(() => conteo++);
console.log("100000 atenciones, tamaño iterativo:", conteo);

try {
  console.log("tamaño recursivo:", grande.tamanioRecursivo());
} catch (error) {
  console.log("tamaño recursivo falló:", error.message);
}

for (const n of [1000, 5000, 10000, 50000]) {
  const lista = new ListaEnlazada();
  for (let i = 0; i < n; i++) lista.agregarAlFinal({ costo: 1 });
  try {
    console.log(n, "recursivo:", lista.tamanioRecursivo());
  } catch (error) {
    console.log(n, "recursivo falló:", error.message);
  }
}
