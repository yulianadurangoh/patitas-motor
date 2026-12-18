import Editor from "../src/dominio/Editor.js";
import Pila from "../src/estructuras/Pila.js";

let fallos = 0;
function esperar(descripcion, obtenido, esperado) {
  const ok = JSON.stringify(obtenido) === JSON.stringify(esperado);
  if (!ok) fallos++;
  console.log(`${ok ? "OK  " : "FALLA"} ${descripcion}`, ok ? "" : `-> ${JSON.stringify(obtenido)} (esperado ${JSON.stringify(esperado)})`);
}

const p = new Pila();
esperar("pila vacía: desapilar", p.desapilar(), null);
esperar("pila vacía: verTope", p.verTope(), null);
p.apilar(1); p.apilar(2); p.apilar(3);
esperar("tamanio()", p.tamanio(), 3);
esperar("verTope", p.verTope(), 3);
esperar("LIFO", [p.desapilar(), p.desapilar(), p.desapilar()], [3, 2, 1]);
esperar("estaVacia", p.estaVacia(), true);

const e = new Editor();
const motivos = (m) => (e.obtenerHistorial(m) ? e.obtenerHistorial(m).aArreglo().map((a) => a.motivo) : []);
const a1 = { motivo: "Vacunación" }, a2 = { motivo: "Control" }, a3 = { motivo: "Limpieza" };

e.agregar("Lola", a1); e.agregar("Lola", a2); e.agregar("Lola", a3);
esperar("agregar x3", motivos("Lola"), ["Vacunación", "Control", "Limpieza"]);

esperar("eliminar existente", e.eliminar("Lola", (a) => a.motivo === "Control"), true);
esperar("eliminar inexistente", e.eliminar("Lola", (a) => a.motivo === "X"), false);
esperar("eliminar mascota inexistente", e.eliminar("Nadie", () => true), false);
esperar("tras eliminar", motivos("Lola"), ["Vacunación", "Limpieza"]);

e.deshacer();
esperar("deshacer eliminar (misma posición)", motivos("Lola"), ["Vacunación", "Control", "Limpieza"]);
e.deshacer();
esperar("deshacer agregar", motivos("Lola"), ["Vacunación", "Control"]);
e.rehacer();
esperar("rehacer agregar", motivos("Lola"), ["Vacunación", "Control", "Limpieza"]);

e.deshacer();
esperar("rehacer disponible", e.pilaRehacer.tamanio(), 2);
e.agregar("Lola", { motivo: "Nueva" });
esperar("acción nueva vacía rehacer", e.pilaRehacer.tamanio(), 0);
esperar("rehacer sin nada", e.rehacer(), false);

const e2 = new Editor();
e2.agregar("Toby", { motivo: "A" });
e2.eliminar("Toby", (a) => a.motivo === "A");
e2.agregar("Toby", { motivo: "B" });
esperar("cola consistente tras eliminar último", e2.obtenerHistorial("Toby").aArreglo().map((a) => a.motivo), ["B"]);

const e3 = new Editor();
esperar("deshacer sin historial", e3.deshacer(), false);

console.log(fallos ? `\n${fallos} fallos` : "\nTodo OK");
