import ListaEnlazada from "../estructuras/ListaEnlazada.js";

class Catalogo {
  constructor(nombre) {
    this.raiz = this.crearNodo(nombre);
  }

  crearNodo(nombre, precio = 0, descuento) {
    return { nombre, precio, descuento, hijos: new ListaEnlazada() };
  }

  agregar(padre, nombre, { precio, descuento } = {}) {
    const encontrado = this.buscar(padre);
    if (!encontrado) return false;
    encontrado.nodo.hijos.agregarAlFinal(this.crearNodo(nombre, precio, descuento));
    return true;
  }

  buscar(nombre) {
    return this.buscarDesde(this.raiz, nombre.toLowerCase(), []);
  }

  buscarDesde(nodo, nombre, camino) {
    const ruta = [...camino, nodo];
    if (nodo.nombre.toLowerCase() === nombre) return { nodo, ruta };
    let hallado = null;
    nodo.hijos.recorrer((hijo) => {
      if (!hallado) hallado = this.buscarDesde(hijo, nombre, ruta);
    });
    return hallado;
  }

  precio(nodo) {
    if (nodo.hijos.estaVacia()) return nodo.precio;
    let total = 0;
    nodo.hijos.recorrer((hijo) => (total += this.precio(hijo)));
    return total * (1 - (nodo.descuento ?? 0));
  }

  consultar(nombre) {
    const encontrado = this.buscar(nombre);
    if (!encontrado) return null;
    const paquete = [...encontrado.ruta].reverse().find((n) => n.descuento !== undefined);
    return {
      ruta: encontrado.ruta.map((n) => n.nombre).join(" > "),
      precio: this.precio(encontrado.nodo),
      paquete: paquete ? { nombre: paquete.nombre, precio: this.precio(paquete), descuento: paquete.descuento } : null,
    };
  }

  recorrer(callback, nodo = this.raiz, nivel = 0) {
    callback(nodo, nivel);
    nodo.hijos.recorrer((hijo) => this.recorrer(callback, hijo, nivel + 1));
  }
}

export default Catalogo;
