import Nodo from "../src/estructuras/Nodo.js";
import ListaEnlazada from "../src/estructuras/ListaEnlazada.js";
import Cola from "../src/estructuras/Cola.js";
import Pila from "../src/estructuras/Pila.js";
import Editor from "../src/dominio/Editor.js";
import Catalogo from "../src/dominio/Catalogo.js";
import { registrarLlegada, atenderSiguiente, hayEnEspera } from "../src/dominio/Recepcion.js";

let fallos = 0;
function probar(nombre, obtenido, esperado) {
  const ok = JSON.stringify(obtenido) === JSON.stringify(esperado);
  if (!ok) fallos++;
  console.log(`${ok ? "OK   " : "FALLA"} ${nombre}${ok ? "" : ` -> ${JSON.stringify(obtenido)}, esperado ${JSON.stringify(esperado)}`}`);
}

console.log("Nodo");
const nodo = new Nodo(5);
probar("normal: guarda el dato", nodo.dato, 5);
probar("borde: siguiente inicia en null", nodo.siguiente, null);

console.log("\nListaEnlazada");
const lista = new ListaEnlazada();
lista.agregarAlFinal(1);
lista.agregarAlFinal(2);
lista.agregarAlInicio(0);
probar("normal: orden tras agregar", lista.aArreglo(), [0, 1, 2]);
probar("normal: insertarEn y eliminarEn", (lista.insertarEn(1, 9), lista.eliminarEn(1)), 9);
probar("borde: eliminarEn fuera de rango", lista.eliminarEn(10), null);
probar("borde: insertarEn fuera de rango", lista.insertarEn(10, 1), false);
lista.eliminarEn(2);
lista.agregarAlFinal(7);
probar("borde: cola correcta tras eliminar el último", lista.aArreglo(), [0, 1, 7]);
probar("borde: lista vacía no encuentra", new ListaEnlazada().buscar(() => true), null);

console.log("\nCola");
const cola = new Cola();
cola.encolar("a");
cola.encolar("b");
probar("normal: FIFO", [cola.desencolar(), cola.desencolar()], ["a", "b"]);
probar("borde: desencolar vacía", cola.desencolar(), null);
cola.encolar("c");
probar("borde: reutilizable tras vaciarse", cola.verFrente(), "c");

console.log("\nPila");
const pila = new Pila();
pila.apilar(1);
pila.apilar(2);
probar("normal: LIFO", [pila.desapilar(), pila.desapilar()], [2, 1]);
probar("borde: desapilar vacía", pila.desapilar(), null);
probar("borde: verTope vacía", pila.verTope(), null);

console.log("\nEditor");
const editor = new Editor();
const motivos = (m) => editor.obtenerHistorial(m).aArreglo().map((a) => a.motivo);
editor.agregar("Lola", { motivo: "A" });
editor.agregar("Lola", { motivo: "B" });
editor.deshacer();
probar("normal: deshacer agregar", motivos("Lola"), ["A"]);
editor.rehacer();
probar("normal: rehacer agregar", motivos("Lola"), ["A", "B"]);
probar("borde: eliminar inexistente", editor.eliminar("Lola", (a) => a.motivo === "Z"), false);
editor.eliminar("Lola", (a) => a.motivo === "A");
editor.deshacer();
probar("borde: deshacer eliminar restaura posición", motivos("Lola"), ["A", "B"]);
probar("borde: deshacer sin acciones", new Editor().deshacer(), false);

console.log("\nRecepcion");
registrarLlegada({ tipo: "General", mascota: "Max" });
registrarLlegada({ tipo: "Urgencia", mascota: "Luna" });
probar("normal: urgencia pasa primero", atenderSiguiente().mascota, "Luna");
atenderSiguiente();
probar("borde: sala vacía devuelve null", atenderSiguiente(), null);
probar("borde: hayEnEspera con sala vacía", hayEnEspera(), false);

console.log("\nCatalogo");
const catalogo = new Catalogo("Raíz");
catalogo.agregar("Raíz", "Paquete", { descuento: 0.5 });
catalogo.agregar("Paquete", "Baño", { precio: 100 });
catalogo.agregar("Paquete", "Corte", { precio: 100 });
probar("normal: ruta", catalogo.consultar("Baño").ruta, "Raíz > Paquete > Baño");
probar("normal: precio de paquete con descuento", catalogo.consultar("Baño").paquete.precio, 100);
probar("borde: servicio inexistente", catalogo.consultar("Nada"), null);
probar("borde: padre inexistente", catalogo.agregar("Nada", "X", { precio: 1 }), false);

console.log(fallos ? `\n${fallos} FALLA(S)` : "\nTodo OK");
process.exitCode = fallos ? 1 : 0;
