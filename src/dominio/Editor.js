import RegistroClinico from "./RegistroClinico.js";
import Pila from "../estructuras/Pila.js";

class Editor extends RegistroClinico {
  constructor() {
    super();
    this.pilaDeshacer = new Pila();
    this.pilaRehacer = new Pila();
  }

  agregar(mascota, atencion) {
    const historial = this.obtenerHistorial(mascota);
    const indice = historial ? historial.obtenerTamanio() : 0;
    this.registrarAtencion(mascota, atencion);

    this.pilaDeshacer.apilar({
      tipo: "agregar",
      mascota,
      atencion,
      indice,
      revertir: () => this.obtenerHistorial(mascota).eliminarEn(indice),
      repetir: () => this.registrarAtencion(mascota, atencion),
    });
    this.vaciarRehacer();
    return true;
  }

  eliminar(mascota, condicion) {
    const historial = this.obtenerHistorial(mascota);
    if (!historial) return false;

    const indice = historial.indiceDe(condicion);
    if (indice === -1) return false;
    const atencion = historial.eliminarEn(indice);

    this.pilaDeshacer.apilar({
      tipo: "eliminar",
      mascota,
      atencion,
      indice,
      revertir: () => this.obtenerHistorial(mascota).insertarEn(indice, atencion),
      repetir: () => this.obtenerHistorial(mascota).eliminarEn(indice),
    });
    this.vaciarRehacer();
    return true;
  }

  deshacer() {
    const accion = this.pilaDeshacer.desapilar();
    if (!accion) return false;
    accion.revertir();
    this.pilaRehacer.apilar(accion);
    return true;
  }

  rehacer() {
    const accion = this.pilaRehacer.desapilar();
    if (!accion) return false;
    accion.repetir();
    this.pilaDeshacer.apilar(accion);
    return true;
  }

  vaciarRehacer() {
    this.pilaRehacer = new Pila();
  }
}

export default Editor;
